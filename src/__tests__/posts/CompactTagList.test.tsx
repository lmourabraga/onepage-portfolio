import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CompactTagList } from "@/components/posts";

describe("CompactTagList", () => {
  it("renders clickable tag pills and invokes onTagClick", () => {
    const handleTagClick = vi.fn();
    render(
      <CompactTagList
        tags={["React", "TypeScript"]}
        activeTag="React"
        onTagClick={handleTagClick}
      />,
    );

    const reactButtons = screen.getAllByRole("button", { name: "#React" });
    fireEvent.click(reactButtons[0]);
    expect(handleTagClick).toHaveBeenCalledWith("React");
  });

  it("renders empty placeholder spacer when no tags are provided", () => {
    const { container } = render(<CompactTagList tags={[]} />);
    expect(container.querySelectorAll("button").length).toBe(0);
  });
});
