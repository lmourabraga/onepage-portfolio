import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("ContactSection", () => {
  it("renders localized placeholders and shows confirmation upon submission", () => {
    render(<ContactSection lang="pt" />);

    const nameInput = screen.getByPlaceholderText(
      translations.pt.contact.namePlaceholder,
    );
    const emailInput = screen.getByPlaceholderText(
      translations.pt.contact.emailPlaceholder,
    );
    const expectedMsgPlaceholder =
      translations.pt.contact.messagePlaceholder.replace(
        "{name}",
        translations.pt.general.name,
      );
    const msgInput = screen.getByPlaceholderText(expectedMsgPlaceholder);

    fireEvent.change(nameInput, { target: { value: "Maria" } });
    fireEvent.change(emailInput, { target: { value: "maria@exemplo.com" } });
    fireEvent.change(msgInput, { target: { value: "Olá, gostaria de falar!" } });

    fireEvent.click(
      screen.getByRole("button", { name: translations.pt.contact.sendButton }),
    );

    expect(
      screen.getByText(translations.pt.contact.successTitle),
    ).toBeInTheDocument();
  });
});
