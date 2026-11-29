import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExperienceSection } from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof ExperienceSection> = {
  title: "Sections/ExperienceSection",
  component: ExperienceSection,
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
type Story = StoryObj<typeof ExperienceSection>;

export const Default: Story = {};
