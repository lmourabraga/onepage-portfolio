import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumb } from "@/components/common";

describe("Breadcrumb", () => {
  it("renders clickable navigation items and marks current page", () => {
    const handleHomeClick = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Home", onClick: handleHomeClick },
          { label: "Articles", href: "#all-articles" },
          { label: "Current Post", isCurrent: true },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(handleHomeClick).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("link", { name: "Articles" })).toHaveAttribute(
      "href",
      "#all-articles",
    );
    expect(screen.getByText("Current Post")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
