import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillsSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("SkillsSection", () => {
  it("renders localized category card titles and skill items", () => {
    render(<SkillsSection lang="pt" />);

    expect(
      screen.getByText(translations.pt.skills.categories.frontend),
    ).toBeInTheDocument();
    expect(
      screen.getByText(translations.pt.skills.categories.backend),
    ).toBeInTheDocument();
    expect(
      screen.getByText(translations.pt.skills.categories.infra),
    ).toBeInTheDocument();
  });
});
