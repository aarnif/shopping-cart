import { describe, test, expect } from "vitest";
import { toPlainText } from "../helpers";

describe("toPlainText", () => {
  test("removes HTML tags from API-style artwork descriptions", () => {
    const htmlString = `<p>In <em>The Coffee House</em>, Alson Skinner Clark painted Chicago on a winter day.</p>
       <p>Like Monet, Clark sought to suggest fog, smoke, and atmosphere.</p>`;

    expect(toPlainText(htmlString)).toBe(
      "In The Coffee House, Alson Skinner Clark painted Chicago on a winter day. Like Monet, Clark sought to suggest fog, smoke, and atmosphere.",
    );
  });
});
