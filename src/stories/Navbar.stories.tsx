import type { Meta, StoryObj } from "@storybook/react-vite";
import { Navbar } from "@/components/common";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof Navbar> = {
  title: "Common/Navbar",
  component: Navbar,
  argTypes: {
    currentLang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
    currentView: {
      control: "select",
      options: ["home", "all-articles", "all-projects", "post", "project"],
    },
  },
  args: {
    currentLang: "en",
    currentView: "home",
    onLanguageChange: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {};

export const Portuguese: Story = {
  args: {
    currentLang: "pt",
  },
};

export const French: Story = {
  args: {
    currentLang: "fr",
  },
};
