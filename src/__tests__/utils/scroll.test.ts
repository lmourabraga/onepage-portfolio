import { describe, expect, it, vi, beforeEach } from "vitest";
import { getSectionScrollTop, scrollToSectionById } from "@/utils/scroll";

describe("Scroll Utilities", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    vi.mocked(window.scrollTo).mockClear();
  });

  it("returns false when scrolling to a missing or empty section ID", () => {
    expect(scrollToSectionById("")).toBe(false);
    expect(scrollToSectionById("#missing-section")).toBe(false);
  });

  it("scrolls smoothly when target section exists in the DOM", () => {
    const section = document.createElement("section");
    section.id = "skills";
    section.getBoundingClientRect = () =>
      ({ top: 600 }) as unknown as DOMRect;
    document.body.appendChild(section);

    expect(getSectionScrollTop(section)).toBeGreaterThan(0);
    expect(scrollToSectionById("#skills", "smooth")).toBe(true);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
  });
});
