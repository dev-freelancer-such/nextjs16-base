import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bell, Heart, Home, Search, User } from "lucide-react";
import { SelectorTabs } from "./SelectorTabs";

const meta: Meta<typeof SelectorTabs> = {
  title: "UI/SelectorTabs",
  component: SelectorTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "gradient",
      values: [
        {
          name: "gradient",
          value: "linear-gradient(315deg, #e3efe8 0%, #96a7cf 74%)",
        },
      ],
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectorTabs>;

const defaultItems = [
  { value: "home", label: "Home", icon: <Home size={22} />, color: "#39a1f4" },
  {
    value: "search",
    label: "Search",
    icon: <Search size={22} />,
    color: "#f48d4e",
  },
  {
    value: "notification",
    label: "Alert",
    icon: <Bell size={22} />,
    color: "#84a91c",
  },
  {
    value: "favorites",
    label: "Favorites",
    icon: <Heart size={22} />,
    color: "#ff6275",
  },
  {
    value: "profile",
    label: "Profile",
    icon: <User size={22} />,
    color: "#9d74ff",
  },
];

// ─── AllVariants ──────────────────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-16 py-8">
      {/* 5 tabs */}
      <section className="flex flex-col gap-4">
        <p className="text-center text-xs font-medium tracking-widest text-white/60 uppercase">
          5 Tabs
        </p>
        <div className="w-[600px]">
          <SelectorTabs defaultValue="home" items={defaultItems} />
        </div>
      </section>

      {/* 3 tabs */}
      <section className="flex flex-col gap-4">
        <p className="text-center text-xs font-medium tracking-widest text-white/60 uppercase">
          3 Tabs
        </p>
        <div className="w-[400px]">
          <SelectorTabs
            defaultValue="home"
            items={[
              {
                value: "home",
                label: "Home",
                icon: <Home size={22} />,
                color: "#39a1f4",
              },
              {
                value: "search",
                label: "Search",
                icon: <Search size={22} />,
                color: "#f48d4e",
              },
              {
                value: "profile",
                label: "Profile",
                icon: <User size={22} />,
                color: "#9d74ff",
              },
            ]}
          />
        </div>
      </section>
    </div>
  ),
};
