import type React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ErrorBoundary } from "@/components/common";
import { translations } from "@/data/translations";

describe("ErrorBoundary", () => {
  it("renders child elements when no error occurs", () => {
    render(
      <ErrorBoundary lang="en">
        <div>Healthy Child</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText("Healthy Child")).toBeInTheDocument();
  });

  it("catches runtime errors and renders localized fallback UI", () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const BrokenChild: React.FC = () => {
      throw new Error("Simulated test crash");
    };

    render(
      <ErrorBoundary lang="fr">
        <BrokenChild />
      </ErrorBoundary>,
    );

    expect(screen.getByText(translations.fr.error.title)).toBeInTheDocument();
    expect(screen.getByText(translations.fr.error.badge)).toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });
});
