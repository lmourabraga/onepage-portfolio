import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompactTagList } from "@/components/posts";

const meta: Meta<typeof CompactTagList> = {
  title: "Posts/CompactTagList",
  component: CompactTagList,
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
    activeTag: {
      control: "text",
    },
  },
  args: {
    tags: ["React", "TypeScript", ".NET", "Architecture", "Docker"],
    size: "md",
    activeTag: "React",
    onTagClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof CompactTagList>;

export const WideContainer: Story = {
  decorators: [
    (Story) => (
      <div className="w-96 p-4 bg-slate-900 rounded-xl border border-slate-800">
        <Story />
      </div>
    ),
  ],
};

export const NarrowOverflowCounter: Story = {
  decorators: [
    (Story) => (
      <div className="w-44 p-4 bg-slate-900 rounded-xl border border-slate-800">
        <Story />
      </div>
    ),
  ],
};
