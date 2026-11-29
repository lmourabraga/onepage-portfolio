import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  SkillsSection,
} from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof AboutSection> = {
  title: "Sections/PageSections",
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

export const AboutHero: Story = {};

export const ExperienceTimeline: Story = {
  render: (args) => <ExperienceSection lang={args.lang} />,
};

export const SkillsCards: Story = {
  render: (args) => <SkillsSection lang={args.lang} />,
};

export const ContactFormAndInfo: Story = {
  render: (args) => <ContactSection lang={args.lang} />,
};
