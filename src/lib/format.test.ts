import { describe, expect, it } from "vitest";
import { amazonSearch, displayHref } from "./format";

describe("displayHref", () => {
  it("strips scheme, www and trailing slash", () => {
    expect(displayHref("https://www.hubxp.com.br")).toBe("hubxp.com.br");
    expect(displayHref("https://elegant.club/")).toBe("elegant.club");
    expect(displayHref("https://www.linkedin.com/in/felipe-santana-maffezzolli/")).toBe(
      "linkedin.com/in/felipe-santana-maffezzolli",
    );
  });

  it("strips mailto", () => {
    expect(displayHref("mailto:contato@felipemaffezzolli.com")).toBe("contato@felipemaffezzolli.com");
  });
});

describe("amazonSearch", () => {
  it("builds an encoded Amazon Brasil search URL", () => {
    expect(amazonSearch("De Zero a Um")).toBe("https://www.amazon.com.br/s?k=De%20Zero%20a%20Um");
    expect(amazonSearch('MacBook Pro 14"')).toBe("https://www.amazon.com.br/s?k=MacBook%20Pro%2014%22");
  });
});
