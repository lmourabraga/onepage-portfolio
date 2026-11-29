import type { Meta, StoryObj } from "@storybook/react-vite";
import { DynamicIcon } from "@/components/common";

const SAMPLE_ICONS = [
  "Code2",
  "Terminal",
  "Layout",
  "Server",
  "Cloud",
  "FolderGit2",
  "BookOpen",
  "Calendar",
  "MapPin",
  "Globe",
  "Mail",
  "Send",
  "Search",
  "Tag",
  "Share2",
  "Github",
  "Linkedin",
  "WhatsApp",
  "Instagram",
  "XTwitter",
];

const meta: Meta<typeof DynamicIcon> = {
  title: "Common/DynamicIcon",
  component: DynamicIcon,
  argTypes: {
    name: {
      control: "select",
      options: SAMPLE_ICONS,
    },
    className: {
      control: "text",
    },
  },
  args: {
    name: "Code2",
    className: "w-8 h-8 text-brand-400",
  },
};

export default meta;
type Story = StoryObj<typeof DynamicIcon>;

export const Playground: Story = {};

export const IconGallery: Story = {
  render: () => (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-4">
      {SAMPLE_ICONS.map((key) => (
        <div
          key={key}
          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-900 border border-slate-800"
        >
          <DynamicIcon name={key} className="w-6 h-6 text-brand-400" />
          <span className="text-[11px] text-slate-400 font-mono">{key}</span>
        </div>
      ))}
    </div>
  ),
};
