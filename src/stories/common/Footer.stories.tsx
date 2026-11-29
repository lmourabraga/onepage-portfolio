import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer } from "@/components/common";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof Footer> = {
  title: "Common/Footer",
  component: Footer,
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
  },
  args: {
    lang: "en",
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};

export const Portuguese: Story = {
  args: {
    lang: "pt",
  },
};
