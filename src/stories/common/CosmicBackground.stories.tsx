import type { Meta, StoryObj } from "@storybook/react-vite";
import { CosmicBackground } from "@/components/common";

const meta: Meta<typeof CosmicBackground> = {
  title: "Common/CosmicBackground",
  component: CosmicBackground,
};

export default meta;
type Story = StoryObj<typeof CosmicBackground>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-slate-800">
        <Story />
      </div>
    ),
  ],
};
