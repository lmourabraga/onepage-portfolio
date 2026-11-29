import type { Meta, StoryObj } from "@storybook/react-vite";
import { ErrorBoundary } from "@/components/common";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof ErrorBoundary> = {
  title: "Common/ErrorBoundary",
  component: ErrorBoundary,
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
  },
  args: {
    lang: "en",
    children: (
      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 text-slate-200">
        Healthy child content wrapped safely inside ErrorBoundary.
      </div>
    ),
  },
};

export default meta;
type Story = StoryObj<typeof ErrorBoundary>;

export const HealthyState: Story = {};
