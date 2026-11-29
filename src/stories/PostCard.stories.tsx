import type { Meta, StoryObj } from "@storybook/react-vite";
import { PostCard } from "@/components/posts";
import { getLocalizedPostsByCategory } from "@/data";

const sampleProject = getLocalizedPostsByCategory("projects", "en")[0];
const sampleArticle = getLocalizedPostsByCategory("articles", "en")[0];

const meta: Meta<typeof PostCard> = {
  title: "Posts/PostCard",
  component: PostCard,
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["compact", "featured"],
    },
    category: {
      control: "inline-radio",
      options: ["projects", "articles"],
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PostCard>;

export const CompactProjectCard: Story = {
  args: {
    post: sampleProject,
    category: "projects",
    variant: "compact",
    dateIcon: "Calendar",
    readIcon: "ArrowRight",
    readLabel: "See project",
    defaultBadge: "Projects",
    fallbackIcon: "FolderGit2",
  },
};

export const FeaturedArticleCard: Story = {
  args: {
    post: sampleArticle,
    category: "articles",
    variant: "featured",
    dateIcon: "Calendar",
    readIcon: "ArrowRight",
    readLabel: "Read Article",
    defaultBadge: "Articles",
    fallbackIcon: "Rss",
  },
};

export const FallbackThumbnail: Story = {
  args: {
    post: {
      ...sampleProject,
      image: "",
    },
    category: "projects",
    variant: "compact",
    dateIcon: "Calendar",
    readIcon: "ArrowRight",
    readLabel: "See project",
    defaultBadge: "Projects",
    fallbackIcon: "FolderGit2",
  },
};
