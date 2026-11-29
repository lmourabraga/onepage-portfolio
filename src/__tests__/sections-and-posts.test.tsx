import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  OnepageSection,
  PostsSection,
  SkillsSection,
} from "@/components/sections";
import { translations } from "@/data/translations";

describe("OnepageSection & Section Content Components", () => {
  it("OnepageSection toggles title and subtitle visibility via boolean props", () => {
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

  it("AboutSection renders localized greeting, author name, summary, and CTAs", () => {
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

  it("ExperienceSection renders localized roles, Present label, and locations", () => {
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

  it("SkillsSection renders localized category card titles", () => {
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

  it("PostsSection supports 'load-more' mode and expands rows on click", () => {
    const handleSelectProject = vi.fn();
    render(
      <PostsSection
        lang="pt"
        category="projects"
        listingType="load-more"
        onSelectPost={handleSelectProject}
      />,
    );

    const initialCards = screen.getAllByRole("article");
    expect(initialCards.length).toBe(4);

    const loadMoreBtn = screen.getByRole("button", {
      name: translations.pt.projects.loadMore,
    });
    fireEvent.click(loadMoreBtn);

    const expandedCards = screen.getAllByRole("article");
    expect(expandedCards.length).toBe(8);
  });

  it("PostsSection supports 'carousel' mode with slide controls and archive CTA", () => {
    const handleViewAll = vi.fn();
    render(
      <PostsSection
        lang="en"
        category="articles"
        listingType="carousel"
        onViewAll={handleViewAll}
      />,
    );

    const slideDots = screen.getAllByRole("button", { name: /Go to slide/i });
    expect(slideDots.length).toBeGreaterThan(1);

    const viewAllLink = screen.getByRole("link", {
      name: translations.en.articles.viewAll,
    });
    fireEvent.click(viewAllLink);
    expect(handleViewAll).toHaveBeenCalledTimes(1);
  });

  it("ContactSection renders localized placeholders and submits message", () => {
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
