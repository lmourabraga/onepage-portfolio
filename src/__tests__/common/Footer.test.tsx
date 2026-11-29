import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/common";
import { translations } from "@/data/translations";

describe("Footer", () => {
  it("resolves localized cloneLink label and URL across en, pt, and fr", () => {
    const { rerender } = render(<Footer lang="en" />);
    expect(
      screen.getByText(translations.en.footer.cloneLink.label),
    ).toBeInTheDocument();

    rerender(<Footer lang="pt" />);
    expect(
      screen.getByText(translations.pt.footer.cloneLink.label),
    ).toBeInTheDocument();

    rerender(<Footer lang="fr" />);
    const cloneAnchor = screen
      .getByText(translations.fr.footer.cloneLink.label)
      .closest("a");
    expect(cloneAnchor).toHaveAttribute(
      "href",
      translations.fr.footer.cloneLink.url,
    );
  });
});
