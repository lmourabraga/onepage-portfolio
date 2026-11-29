import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostThumbnail } from "@/components/posts";

describe("PostThumbnail", () => {
  it("renders cover image and switches to fallback icon on image error or missing src", () => {
    const { container, rerender } = render(
      <PostThumbnail src="https://example.com/cover.jpg" alt="Post Cover" />,
    );

    const img = screen.getByRole("img", { name: "Post Cover" });
    expect(img).toBeInTheDocument();

    fireEvent.error(img);
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<PostThumbnail src="" alt="Missing Cover" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
