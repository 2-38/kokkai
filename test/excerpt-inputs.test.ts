import { expect, it } from "vitest";
import { extractExcerpt } from "../src/excerpt.js";

it("center excerpts on half-width voiced kana matches", () => {
  const speech = "前".repeat(80) + "ｶﾞｽ料金" + "後".repeat(80);
  expect(extractExcerpt(speech, "ガス", 40)).toContain("ｶﾞｽ料金");
  expect(extractExcerpt(speech, "料金", 40)).toContain("料金");
});
