import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TetrominoLoading } from "./TetrominoLoading";

const meta: Meta<typeof TetrominoLoading> = {
  title: "UI/TetrominoLoading",
  component: TetrominoLoading,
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
type Story = StoryObj<typeof TetrominoLoading>;

export const Overlay: Story = {
  args: {
    overlay: true,
  },
};

export const Inline: Story = {
  parameters: {
    layout: "centered",
    backgrounds: { default: "dark" },
  },
  render: () => (
    <div className="flex h-60 w-60 items-center justify-center bg-black">
      <TetrominoLoading overlay={false} />
    </div>
  ),
};
