import type { Meta, StoryObj } from "@storybook/react-vite";
import { PostsSection } from "@/components/sections";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof PostsSection> = {
  title: "Sections/PostsSection",
  component: PostsSection,
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
    category: {
      control: "inline-radio",
      options: ["projects", "articles"],
    },
    listingType: {
      control: "inline-radio",
      options: ["load-more", "carousel"],
    },
  },
  args: {
    lang: "en",
    category: "projects",
    listingType: "load-more",
  },
};

export default meta;
type Story = StoryObj<typeof PostsSection>;

export const ProjectsLoadMoreGrid: Story = {
  args: {
    category: "projects",
    listingType: "load-more",
  },
};

export const ArticlesCarousel: Story = {
  args: {
    category: "articles",
    listingType: "carousel",
  },
};
