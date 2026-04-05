import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Home, LayoutDashboard, Search, Settings, User } from "lucide-react";
import { BlobTabs } from "./BlobTabs";

const meta: Meta<typeof BlobTabs> = {
  title: "UI/BlobTabs",
  component: BlobTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof BlobTabs>;

// ─── AllVariants ─────────────────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-16 py-8">
      {/* 3 tabs */}
      <section className="flex flex-col items-center gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          3 Tabs
        </p>
        <div className="w-[320px]">
          <BlobTabs
            defaultValue="home"
            items={[
              { value: "home", icon: <Home size={22} /> },
              { value: "search", icon: <Search size={22} /> },
              { value: "profile", icon: <User size={22} /> },
            ]}
          />
        </div>
      </section>

      {/* 4 tabs */}
      <section className="flex flex-col items-center gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          4 Tabs
        </p>
        <div className="w-[360px]">
          <BlobTabs
            defaultValue="dashboard"
            items={[
              { value: "home", icon: <Home size={22} /> },
              { value: "dashboard", icon: <LayoutDashboard size={22} /> },
              { value: "search", icon: <Search size={22} /> },
              { value: "settings", icon: <Settings size={22} /> },
            ]}
          />
        </div>
      </section>

      {/* 5 tabs */}
      <section className="flex flex-col items-center gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          5 Tabs
        </p>
        <div className="w-[400px]">
          <BlobTabs
            defaultValue="search"
            items={[
              { value: "home", icon: <Home size={22} /> },
              { value: "dashboard", icon: <LayoutDashboard size={22} /> },
              { value: "search", icon: <Search size={22} /> },
              { value: "profile", icon: <User size={22} /> },
              { value: "settings", icon: <Settings size={22} /> },
            ]}
          />
        </div>
      </section>
    </div>
  ),
};
