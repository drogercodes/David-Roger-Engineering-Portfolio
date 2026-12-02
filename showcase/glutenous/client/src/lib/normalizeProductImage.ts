/**
 * Product image normalization and browser-side recovery.
 *
 * Canonical package images normally arrive through Glutenous' signed,
 * same-origin /api/product-image proxy. If that proxy load fails in the
 * browser, recover to the local product placeholder instead of exposing the
 * browser's broken-image glyph.
 */

export const PRODUCT_IMAGE_FALLBACK_URL = "/placeholder-product.svg";
const RECOVERY_ATTRIBUTE = "data-glutenous-image-recovered";
const RECOVERY_INSTALLED_KEY = "__glutenousProductImageRecoveryInstalled";

type RecoverableImageElement = {
  currentSrc?: string;
  src: string;
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
};

function isNonEmpty(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export function normalizeProductImage(product: Record<string, any> | null | undefined): string | null {
  if (!product) return null;
  // Prefer the explicitly selected front packaging photo when available.
  const display = product.selected_images?.front?.display;
  if (display && typeof display === "object") {
    for (const val of Object.values(display)) {
      if (isNonEmpty(val)) return (val as string).trim();
    }
  }
  if (isNonEmpty(product.image_front_url)) return product.image_front_url.trim();
  // Legacy imageUrl/image_url may be non-front or user-submitted photos.
  // Do not promote them into an authoritative package image.
  return null;
}

function browserOrigin(): string | null {
  if (typeof window === "undefined" || !window.location?.origin) return null;
  return window.location.origin;
}

export function isRecoverableProductImageUrl(value: unknown, origin = browserOrigin()): boolean {
  if (!isNonEmpty(value)) return false;
  try {
    if (!origin) return value.startsWith("/api/product-image?");
    const parsed = new URL(value, origin);
    return parsed.origin === origin && parsed.pathname === "/api/product-image";
  } catch {
    return false;
  }
}

function looksLikeImageElement(target: unknown): target is RecoverableImageElement {
  if (!target || typeof target !== "object") return false;
  const row = target as Partial<RecoverableImageElement>;
  return (
    typeof row.src === "string" &&
    typeof row.getAttribute === "function" &&
    typeof row.setAttribute === "function" &&
    typeof row.removeAttribute === "function"
  );
}

export function recoverBrokenProductImageElement(
  target: unknown,
  origin = browserOrigin(),
): boolean {
  if (!looksLikeImageElement(target)) return false;
  // ProductPhoto owns its explicit unavailable state; never replace its source.
  if (target.getAttribute("data-product-image-error") === "unavailable") return false;
  const currentSource = target.currentSrc || target.src;
  if (!isRecoverableProductImageUrl(currentSource, origin)) return false;
  if (target.getAttribute(RECOVERY_ATTRIBUTE) === "true") return false;

  target.setAttribute(RECOVERY_ATTRIBUTE, "true");
  target.removeAttribute("srcset");
  target.src = PRODUCT_IMAGE_FALLBACK_URL;
  return true;
}

export function installProductImageRecovery(): void {
  if (typeof window === "undefined") return;
  const recoveryWindow = window as typeof window & Record<string, unknown>;
  if (recoveryWindow[RECOVERY_INSTALLED_KEY] === true) return;
  recoveryWindow[RECOVERY_INSTALLED_KEY] = true;
  window.addEventListener("error", (event) => {
    recoverBrokenProductImageElement(event.target);
  }, true);
}

installProductImageRecovery();
