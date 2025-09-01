import { describe, it, expect } from "vitest";
import { formatMovieTitle, validateYear } from "../string-utils";

describe("formatMovieTitle", () => {
  it("should format movie title correctly", () => {
    expect(formatMovieTitle("blade runner")).toBe("Blade Runner");
    expect(formatMovieTitle("THE MATRIX")).toBe("The Matrix");
    expect(formatMovieTitle("inception")).toBe("Inception");
  });

  it("should remove non-English letters and symbols", () => {
    expect(formatMovieTitle("@@THIS is a moviE!!")).toBe("This Is A Movie");
    expect(formatMovieTitle("Blade Runner 2049")).toBe("Blade Runner");
    expect(
      formatMovieTitle("The Lord of the Rings: The Fellowship of the Ring")
    ).toBe("The Lord Of The Rings The Fellowship Of The Ring");
  });

  it("should handle empty and whitespace strings", () => {
    expect(formatMovieTitle("")).toBe("");
    expect(formatMovieTitle("   ")).toBe("");
    expect(formatMovieTitle("  test  ")).toBe("Test");
  });

  it("should handle single words", () => {
    expect(formatMovieTitle("inception")).toBe("Inception");
    expect(formatMovieTitle("MATRIX")).toBe("Matrix");
  });
});

describe("validateYear", () => {
  it("should validate correct years", () => {
    expect(validateYear("2023")).toBe(true);
    expect(validateYear("1999")).toBe(true);
    expect(validateYear("1888")).toBe(true);
    expect(validateYear("2025")).toBe(true);
  });

  it("should reject invalid years", () => {
    expect(validateYear("1887")).toBe(false);
    expect(validateYear("2027")).toBe(false);
    expect(validateYear("0")).toBe(false);
    expect(validateYear("-1")).toBe(false);
  });

  it("should handle edge cases", () => {
    expect(validateYear("")).toBe(false);
    expect(validateYear("abc")).toBe(false);
    expect(validateYear("2023.5")).toBe(true); // parseInt('2023.5') = 2023, which is valid
  });
});
