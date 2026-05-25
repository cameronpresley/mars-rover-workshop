import { add } from "./math.js";

describe("add", () => {
  it("add two positive is positive", () => {
    expect(add(2, 2)).toBe(4);
  });
});
