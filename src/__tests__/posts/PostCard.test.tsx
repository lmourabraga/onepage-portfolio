import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PostCard } from "@/components/posts";
import { getLocalizedPostsByCategory } from "@/data";

describe("PostCard", () => {
  it("renders post metadata and triggers onSelectPost on click", () => {
    const samplePost = getLocalizedPostsByCategory("projects", "en")[0];
    const handleSelect = vi.fn();

    render(
      <PostCard
        post={samplePost}
        category="projects"
        variant="compact"
        dateIcon="Calendar"
        readIcon="ArrowRight"
        readLabel="See project"
        defaultBadge="Projects"
        fallbackIcon="FolderGit2"
        onSelectPost={handleSelect}
      />,
    );

    expect(screen.getByText(samplePost.title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "See project" }));
    expect(handleSelect).toHaveBeenCalledWith(samplePost.slug);
  });
});
