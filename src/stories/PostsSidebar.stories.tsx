import type { Meta, StoryObj } from "@storybook/react-vite";
import { PostsSidebar } from "@/components/posts";
import { ALL_LANGUAGES } from "@/data";

const meta: Meta<typeof PostsSidebar> = {
  title: "Posts/PostsSidebar",
  component: PostsSidebar,
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ALL_LANGUAGES,
    },
    category: {
      control: "inline-radio",
      options: ["articles", "projects"],
    },
  },
  args: {
    lang: "en",
    category: "articles",
    activeTag: "React",
    activeQuery: "",
    onSearch: () => {},
    onTagClick: () => {},
    onPostClick: () => {},
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PostsSidebar>;

export const ArticlesSidebarView: Story = {};

export const ProjectsSidebarView: Story = {
  args: {
    category: "projects",
    lang: "pt",
  },
};
