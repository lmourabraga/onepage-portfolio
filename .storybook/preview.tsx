import React from "react";
import type { Preview } from "@storybook/react-vite";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "portfolio-dark",
      values: [
        { name: "portfolio-dark", value: "#020617" },
        { name: "slate-surface", value: "#0f172a" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-slate-950 text-slate-100 p-6 rounded-2xl">
        <Story />
      </div>
    ),
  ],
};

export default preview;
