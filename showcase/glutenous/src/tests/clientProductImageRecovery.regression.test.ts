import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PRODUCT_IMAGE_FALLBACK_URL,
  installProductImageRecovery,
  isRecoverableProductImageUrl,
  recoverBrokenProductImageElement,
} from "../../client/src/lib/normalizeProductImage";

const ORIGIN = "https://glutenous.app";

function fakeImage(src: string, currentSrc = "") {
  const attributes = new Map<string, string>([["srcset", "large 2x"]]);
  return {
    src,
    currentSrc,
    getAttribute: vi.fn((name: string) => attributes.get(name) ?? null),
    setAttribute: vi.fn((name: string, value: string) => attributes.set(name, value)),
    removeAttribute: vi.fn((name: string) => attributes.delete(name)),
    attributes,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("client product image recovery", () => {
  it("recognizes only same-origin Glutenous product-image proxy URLs", () => {
    expect(isRecoverableProductImageUrl("/api/product-image?url=abc&sig=123", ORIGIN)).toBe(true);
    expect(isRecoverableProductImageUrl(`${ORIGIN}/api/product-image?url=abc&sig=123`, ORIGIN)).toBe(true);
    expect(isRecoverableProductImageUrl("https://evil.example/api/product-image?url=abc&sig=123", ORIGIN)).toBe(false);
    expect(isRecoverableProductImageUrl("https://example.com/package.jpg", ORIGIN)).toBe(false);
    expect(isRecoverableProductImageUrl(PRODUCT_IMAGE_FALLBACK_URL, ORIGIN)).toBe(false);
  });

  it("recovers a failed signed proxy image to the local placeholder", () => {
    const image = fakeImage(`${ORIGIN}/api/product-image?url=abc&sig=123`);
    expect(recoverBrokenProductImageElement(image, ORIGIN)).toBe(true);
    expect(image.src).toBe(PRODUCT_IMAGE_FALLBACK_URL);
    expect(image.attributes.has("srcset")).toBe(false);
    expect(image.getAttribute("data-glutenous-image-recovered")).toBe("true");
  });

  it("leaves a managed product photo unchanged so its unavailable state can render", () => {
    const image = fakeImage(`${ORIGIN}/api/product-image?url=abc&sig=123`);
    image.attributes.set("data-product-image-error", "unavailable");
    expect(recoverBrokenProductImageElement(image, ORIGIN)).toBe(false);
    expect(image.src).toContain("/api/product-image?");
    expect(image.attributes.has("srcset")).toBe(true);
  });

  it("uses currentSrc when the browser selected it and prevents recovery loops", () => {
    const image = fakeImage("/some-old-src.jpg", `${ORIGIN}/api/product-image?url=abc&sig=123`);
    expect(recoverBrokenProductImageElement(image, ORIGIN)).toBe(true);
    expect(recoverBrokenProductImageElement(image, ORIGIN)).toBe(false);
  });

  it("installs one capture-phase error listener and routes failed proxy images through recovery", () => {
    let errorListener: ((event: { target: unknown }) => void) | undefined;
    const addEventListener = vi.fn((type: string, listener: (event: { target: unknown }) => void, capture?: boolean) => {
      if (type === "error" && capture === true) errorListener = listener;
    });
    const fakeWindow: any = {
      location: { origin: ORIGIN },
      addEventListener,
    };
    vi.stubGlobal("window", fakeWindow);

    installProductImageRecovery();
    installProductImageRecovery();
    expect(addEventListener).toHaveBeenCalledTimes(1);
    expect(errorListener).toBeTypeOf("function");

    const image = fakeImage(`${ORIGIN}/api/product-image?url=abc&sig=123`);
    errorListener!({ target: image });
    expect(image.src).toBe(PRODUCT_IMAGE_FALLBACK_URL);
    expect(image.attributes.has("srcset")).toBe(false);
  });

  it("does not mutate unrelated, cross-origin, lookalike, or malformed targets", () => {
    for (const src of [
      "https://evil.example/api/product-image?url=abc&sig=123",
      `${ORIGIN}/api/product-image-legacy?url=abc&sig=123`,
      `${ORIGIN}/images/api/product-image?url=abc&sig=123`,
      "not a url at all",
    ]) {
      const image = fakeImage(src);
      expect(recoverBrokenProductImageElement(image, ORIGIN)).toBe(false);
      expect(image.src).toBe(src);
      expect(image.attributes.has("srcset")).toBe(true);
    }
    expect(recoverBrokenProductImageElement({}, ORIGIN)).toBe(false);
  });
});
