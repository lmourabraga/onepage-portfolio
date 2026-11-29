import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkillsSection } from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof SkillsSection> = {
  title: "Sections/SkillsSection",
  component: SkillsSection,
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
type Story = StoryObj<typeof SkillsSection>;

export const Default: Story = {};
