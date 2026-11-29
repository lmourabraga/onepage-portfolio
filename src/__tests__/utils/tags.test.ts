import { describe, expect, it } from "vitest";
import { getCompactTags } from "@/utils/tags";

describe("Tag Utilities (getCompactTags)", () => {
  it("handles empty and single-tag lists", () => {
    expect(getCompactTags([])).toEqual({ visibleTags: [], remaining: 0 });
    expect(getCompactTags(["React"])).toEqual({
      visibleTags: ["React"],
      remaining: 0,
    });
  });

  it("limits tags when the first tag is very long", () => {
    const result = getCompactTags([
      "AI-assisted Development",
      "React",
      "TypeScript",
    ]);
    expect(result.visibleTags).toEqual(["AI-assisted Development"]);
    expect(result.remaining).toBe(2);
  });

  it("packs multiple short tags up to maxChars and maxCount", () => {
    const result = getCompactTags(
      ["React", ".NET", "PHP", "Docker", "AWS"],
      20,
      3,
    );
    expect(result.visibleTags).toEqual(["React", ".NET", "PHP"]);
    expect(result.remaining).toBe(2);
  });
});
