import { describe, expect, it } from "vitest";
import { validRetailBarcode, confirmRetailDetection } from "../../client/src/lib/retailBarcodeValidation";

describe("camera retail barcode acceptance", () => {
  it("accepts the physical Velveeta UPC and its EAN-13 form", () => {
    expect(validRetailBarcode("021000023394")).toBe(true);
    expect(validRetailBarcode("0021000023394")).toBe(true);
  });
  it("recognizes that the wrong staging barcode can still have a valid checksum", () => {
    expect(validRetailBarcode("9077060023394")).toBe(true);
    expect("9077060023394").not.toBe("0021000023394");
    expect(confirmRetailDetection(null, "9077060023394").confirmed).toBe(false);
  });
  it("rejects malformed and non-retail codes", () => {
    expect(validRetailBarcode("021000023395")).toBe(false);
    expect(validRetailBarcode("1234567890")).toBe(false);
    expect(validRetailBarcode("021000023394x")).toBe(false);
  });
  it("requires consecutive matching valid camera readings", () => {
    const first = confirmRetailDetection(null, "021000023394");
    expect(first).toEqual({ next: "021000023394", confirmed: false });
    expect(confirmRetailDetection(first.next, "021000023394").confirmed).toBe(true);
    expect(confirmRetailDetection(first.next, "021000023395").confirmed).toBe(false);
  });
});
