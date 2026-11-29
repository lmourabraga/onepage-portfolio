import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CosmicBackground } from "@/components/common";

describe("CosmicBackground", () => {
  it("renders the particle canvas and ambient background layers", () => {
    const { container } = render(<CosmicBackground />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });
});
