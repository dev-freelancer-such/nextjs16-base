import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BlurLoading } from "./BlurLoading";

const meta: Meta<typeof BlurLoading> = {
  title: "UI/BlurLoading",
  component: BlurLoading,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#000000" }],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BlurLoading>;

// ─── Default overlay ──────────────────────────────────────────────────────────
export const Overlay: Story = {
  args: {
    label: "LOADING",
    overlay: true,
  },
};

// ─── Custom label ─────────────────────────────────────────────────────────────
export const CustomLabel: Story = {
  args: {
    label: "PLEASE WAIT",
    overlay: true,
  },
};

// ─── Inline (no overlay) ─────────────────────────────────────────────────────
export const Inline: Story = {
  parameters: {
    layout: "centered",
    backgrounds: { default: "dark" },
  },
  render: () => (
    <div className="flex h-40 w-full items-center justify-center bg-black">
      <BlurLoading label="LOADING" overlay={false} />
    </div>
  ),
};
