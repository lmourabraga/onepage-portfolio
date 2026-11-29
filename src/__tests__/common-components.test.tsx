import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Breadcrumb,
  DynamicIcon,
  ErrorBoundary,
  Footer,
  Navbar,
} from "@/components/common";
import { translations } from "@/data/translations";

describe("Common Components", () => {
  it("DynamicIcon renders SVG icons case-insensitively and returns null for empty name", () => {
    const { container, rerender } = render(
      <DynamicIcon name="github" className="w-6 h-6" />,
    );
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<DynamicIcon name="UnknownCustomIconKey" />);
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<DynamicIcon name="" />);
    expect(container.querySelector("svg")).toBeNull();
  });

  it("Breadcrumb renders navigation items and marks current page", () => {
    const handleHomeClick = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Home", onClick: handleHomeClick },
          { label: "Articles", href: "#all-articles" },
          { label: "Current Post", isCurrent: true },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(handleHomeClick).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("link", { name: "Articles" })).toHaveAttribute(
      "href",
      "#all-articles",
    );
    expect(screen.getByText("Current Post")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("Navbar renders localized links and triggers language switch", () => {
    const handleLanguageChange = vi.fn();
    render(
      <Navbar
        currentLang="pt"
        onLanguageChange={handleLanguageChange}
        currentView="home"
      />,
    );

    expect(screen.getByText(translations.pt.nav.about)).toBeInTheDocument();
    expect(
      screen.getByText(translations.pt.nav.experience),
    ).toBeInTheDocument();

    const languageSelects = screen.getAllByLabelText("Select Language");
    fireEvent.change(languageSelects[0], { target: { value: "fr" } });
    expect(handleLanguageChange).toHaveBeenCalledWith("fr");

    const menuButton = screen.getByLabelText("Toggle Navigation Menu");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
  });

  it("Footer resolves localized cloneLink label and URL from translations.ts", () => {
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

  it("ErrorBoundary catches runtime errors and renders localized fallback UI", () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const BrokenChild: React.FC = () => {
      throw new Error("Simulated test crash");
    };

    render(
      <ErrorBoundary lang="fr">
        <BrokenChild />
      </ErrorBoundary>,
    );

    expect(screen.getByText(translations.fr.error.title)).toBeInTheDocument();
    expect(screen.getByText(translations.fr.error.badge)).toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });
});
