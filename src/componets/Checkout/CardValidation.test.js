// Tests for the Luhn (Mod 10) card number validation helper.
// Valid/invalid samples are taken from common test card number ranges.
import ValidateLohnMod10 from "./CardValidation";

describe("CardValidation (Luhn algorithm)", () => {
  // A number that passes the Luhn check should return true.
  it("returns true for a valid Visa test number", () => {
    expect(ValidateLohnMod10("4532015112830366")).toBe(true);
  });

  it("returns true for a valid MasterCard test number", () => {
    expect(ValidateLohnMod10("5425233430109903")).toBe(true);
  });

  // A number that fails the Luhn check should return false.
  it("returns false for an invalid number", () => {
    expect(ValidateLohnMod10("1234567890123456")).toBe(false);
  });

  // An empty string is not a valid card number.
  it("returns false for an empty string", () => {
    expect(ValidateLohnMod10("")).toBe(false);
  });

  // Non-digit input (e.g. spaces or letters) should be rejected outright.
  it("returns false for non-numeric input", () => {
    expect(ValidateLohnMod10("4532 0151 1283 0366")).toBe(false);
    expect(ValidateLohnMod10("abcd")).toBe(false);
  });

  it("returns true for a valid American Express test number", () => {
    expect(ValidateLohnMod10("374245455400126")).toBe(true);
  });
});
