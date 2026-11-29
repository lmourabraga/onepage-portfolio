import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExperienceSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("ExperienceSection", () => {
  it("renders localized roles, Present label, and locations", () => {
    render(<ExperienceSection lang="pt" />);

    expect(
      screen.getByText(translations.pt.experience.items.growin.role),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(translations.pt.experience.items.growin.location)[0],
    ).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(translations.pt.experience.present)),
    ).toBeInTheDocument();
  });
});
