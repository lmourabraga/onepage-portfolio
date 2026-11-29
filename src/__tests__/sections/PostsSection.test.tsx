import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PostsSection } from "@/components/sections";
import { translations } from "@/data/translations";

describe("PostsSection", () => {
  it("supports 'load-more' mode and expands rows on click", () => {
    render(
      <PostsSection
        lang="pt"
        category="projects"
        listingType="load-more"
        onSelectPost={vi.fn()}
      />,
    );

    expect(screen.getAllByRole("article").length).toBe(4);

    fireEvent.click(
      screen.getByRole("button", { name: translations.pt.projects.loadMore }),
    );

    expect(screen.getAllByRole("article").length).toBe(8);
  });

  it("supports 'carousel' mode with slide controls and archive CTA", () => {
    const handleViewAll = vi.fn();
    render(
      <PostsSection
        lang="en"
        category="articles"
        listingType="carousel"
        onViewAll={handleViewAll}
      />,
    );

    expect(
      screen.getAllByRole("button", { name: /Go to slide/i }).length,
    ).toBeGreaterThan(1);

    fireEvent.click(
      screen.getByRole("link", { name: translations.en.articles.viewAll }),
    );
    expect(handleViewAll).toHaveBeenCalledTimes(1);
  });
});
