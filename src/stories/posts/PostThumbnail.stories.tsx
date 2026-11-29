import type { Meta, StoryObj } from "@storybook/react-vite";
import { PostThumbnail } from "@/components/posts";

const meta: Meta<typeof PostThumbnail> = {
  title: "Posts/PostThumbnail",
  component: PostThumbnail,
  argTypes: {
    iconSize: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
    fallbackIcon: {
      control: "select",
      options: ["Rss", "FolderGit2", "BookOpen", "Code2"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80 h-44 rounded-xl overflow-hidden border border-slate-800">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PostThumbnail>;

export const WithCoverImage: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    alt: "Modern Architecture Cover",
    iconSize: "md",
  },
};

export const FallbackIconState: Story = {
  args: {
    src: "",
    alt: "Fallback Thumbnail",
    iconSize: "md",
    fallbackIcon: "FolderGit2",
  },
};
