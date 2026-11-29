import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb } from "@/components/common";

const meta: Meta<typeof Breadcrumb> = {
  title: "Common/Breadcrumb",
  component: Breadcrumb,
  args: {
    items: [
      { label: "Home", onClick: () => {} },
      { label: "Articles", href: "#all-articles" },
      {
        label: "Replatforming Legacy Systems into Modern React & .NET",
        isCurrent: true,
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {};
