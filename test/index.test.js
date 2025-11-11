import {it, describe, expect} from "vitest";
import {add} from "../src/index.js";

describe("test", () => {
  it("add", () => {
    expect(add(5, 4)).toEqual(9);
  })
})
