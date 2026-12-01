import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { convertWeightToImperial } from "../src/utils/bmiUtils.ts";

describe("convertWeightToImperial", () => {
  it("keeps the remaining pounds when the weight is below one stone", () => {
    const [stone, pounds] = convertWeightToImperial(7);

    assert.equal(stone, 0);
    assert.equal(pounds, 7);
  });

  it("converts exactly one stone to a single stone with no remaining pounds", () => {
    const [stone, pounds] = convertWeightToImperial(14);

    assert.equal(stone, 1);
    assert.equal(pounds, 0);
  });

  it("keeps the remaining pounds when the weight is above one stone", () => {
    const [stone, pounds] = convertWeightToImperial(15);

    assert.equal(stone, 1);
    assert.equal(pounds, 1);
  });
});
