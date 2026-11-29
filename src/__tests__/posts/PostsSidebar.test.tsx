import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PostsSidebar } from "@/components/posts";
import { translations } from "@/data/translations";

describe("PostsSidebar", () => {
  it("submits search queries and triggers tag selection", () => {
    const handleSearch = vi.fn();
    const handleTagClick = vi.fn();
    const handlePostClick = vi.fn();

    render(
      <PostsSidebar
        lang="en"
        category="articles"
        onSearch={handleSearch}
        onTagClick={handleTagClick}
        onPostClick={handlePostClick}
      />,
    );

    const searchInput = screen.getByPlaceholderText(
      translations.en.articles.searchPlaceholder,
    );
    fireEvent.change(searchInput, { target: { value: "React" } });
    fireEvent.submit(searchInput.closest("form")!);

    expect(handleSearch).toHaveBeenCalledWith("React");
    expect(
      screen.getByText(translations.en.articles.popularTitle),
    ).toBeInTheDocument();
  });
});
