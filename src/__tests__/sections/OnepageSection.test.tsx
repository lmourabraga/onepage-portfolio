import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OnepageSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("OnepageSection", () => {
  it("toggles section title and subtitle visibility via boolean props", () => {
    const { rerender } = render(
      <OnepageSection id="skills" lang="en" title subtitle>
        <div>Section Body</div>
      </OnepageSection>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: translations.en.skills.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(translations.en.skills.subtitle),
    ).toBeInTheDocument();

    rerender(
      <OnepageSection id="about" lang="en" title={false} subtitle={false}>
        <div>Hero Body</div>
      </OnepageSection>,
    );

    expect(screen.queryByRole("heading", { level: 2 })).toBeNull();
    expect(screen.getByText("Hero Body")).toBeInTheDocument();
  });
});
