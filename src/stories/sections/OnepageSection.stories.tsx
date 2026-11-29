import type { Meta, StoryObj } from "@storybook/react-vite";
import { OnepageSection, SkillsSection } from "@/components/sections";
import { ALL_LANGUAGES, DEFAULT_SECTION_ORDER } from "@/data";

const meta: Meta<typeof OnepageSection> = {
  title: "Sections/OnepageSection",
  component: OnepageSection,
  argTypes: {
    id: {
      control: "select",
      options: DEFAULT_SECTION_ORDER,
    },
    lang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
    title: {
      control: "boolean",
    },
    subtitle: {
      control: "boolean",
    },
  },
  args: {
    id: "skills",
    lang: "en",
    title: true,
    subtitle: true,
    children: <SkillsSection lang="en" />,
  },
};

export default meta;
type Story = StoryObj<typeof OnepageSection>;

export const WithTitleAndSubtitle: Story = {};

export const WithoutHeadingLikeHero: Story = {
  args: {
    title: false,
    subtitle: false,
  },
};
