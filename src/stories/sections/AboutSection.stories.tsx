import type { Meta, StoryObj } from "@storybook/react-vite";
import { AboutSection } from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof AboutSection> = {
  title: "Sections/AboutSection",
  component: AboutSection,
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
type Story = StoryObj<typeof AboutSection>;

export const Default: Story = {};
