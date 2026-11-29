import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactSection } from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof ContactSection> = {
  title: "Sections/ContactSection",
  component: ContactSection,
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
type Story = StoryObj<typeof ContactSection>;

export const Default: Story = {};
