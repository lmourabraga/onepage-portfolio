import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/common";
import { translations } from "@/data/translations";

describe("Navbar", () => {
  it("renders localized links, switches languages, and toggles mobile menu", () => {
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
});
