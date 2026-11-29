import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/common";
import { translations } from "@/data/translations";

describe("Footer", () => {
  it("resolves localized rights text, cloneLink label, and URL across en, pt, and fr", () => {
    const { rerender } = render(<Footer lang="en" />);
    expect(
      screen.getByText(new RegExp(translations.en.footer.rights)),
    ).toBeInTheDocument();
    expect(
      screen.getByText(translations.en.footer.cloneLink.label),
    ).toBeInTheDocument();

    rerender(<Footer lang="pt" />);
    expect(
      screen.getByText(new RegExp(translations.pt.footer.rights)),
    ).toBeInTheDocument();
    expect(
      screen.getByText(translations.pt.footer.cloneLink.label),
    ).toBeInTheDocument();

    rerender(<Footer lang="fr" />);
    expect(
      screen.getByText(new RegExp(translations.fr.footer.rights)),
    ).toBeInTheDocument();
    const cloneAnchor = screen
      .getByText(translations.fr.footer.cloneLink.label)
      .closest("a");
    expect(cloneAnchor).toHaveAttribute(
      "href",
      translations.fr.footer.cloneLink.url,
    );
  });
});
