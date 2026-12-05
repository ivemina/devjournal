import { describe, expect, it } from "vitest";
import { calculateReadingTime } from "./reading-time";

const words = (count: number) => Array(count).fill("word").join(" ");

describe("calculateReadingTime", () => {
  it("returns 1 for empty content", () => {
    expect(calculateReadingTime("")).toBe(1);
  });

  it("returns 1 for exactly 200 words", () => {
    expect(calculateReadingTime(words(200))).toBe(1);
  });

  it("returns 2 for 201 words", () => {
    expect(calculateReadingTime(words(201))).toBe(2);
  });
});