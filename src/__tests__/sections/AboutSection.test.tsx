import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("AboutSection", () => {
  it("renders localized greeting, author name, summary, and CTA buttons", () => {
    render(<AboutSection lang="fr" />);

    expect(
      screen.getByText(new RegExp(translations.fr.about.greeting)),
    ).toBeInTheDocument();
    expect(screen.getByText(translations.fr.general.name)).toBeInTheDocument();
    expect(screen.getByText(translations.fr.about.summary)).toBeInTheDocument();
    expect(
      screen.getByText(translations.fr.about.buttons.getInTouch.label),
    ).toBeInTheDocument();
  });
});
