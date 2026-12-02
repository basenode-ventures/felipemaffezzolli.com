import { describe, expect, it } from "vitest";
import { displayHref } from "./format";

describe("displayHref", () => {
  it("strips scheme, www and trailing slash", () => {
    expect(displayHref("https://www.hubxp.com.br")).toBe("hubxp.com.br");
    expect(displayHref("https://elegant.club/")).toBe("elegant.club");
    expect(displayHref("https://www.linkedin.com/in/felipe-santana-maffezzolli/")).toBe(
      "linkedin.com/in/felipe-santana-maffezzolli",
    );
  });

  it("strips mailto", () => {
    expect(displayHref("mailto:felipe@hubxp.com.br")).toBe("felipe@hubxp.com.br");
  });
});
