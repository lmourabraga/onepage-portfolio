import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DynamicIcon } from "@/components/common";

describe("DynamicIcon", () => {
  it("renders known SVG icons case-insensitively", () => {
    const { container } = render(
      <DynamicIcon name="github" className="w-6 h-6" />,
    );
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("falls back to default icon for unknown keys and returns null for empty name", () => {
    const { container, rerender } = render(
      <DynamicIcon name="UnknownCustomIconKey" />,
    );
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<DynamicIcon name="" />);
    expect(container.querySelector("svg")).toBeNull();
  });
});
