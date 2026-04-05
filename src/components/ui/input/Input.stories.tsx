import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Mail, Search, User } from "lucide-react";
import { useState } from "react";

import { FloatingLabelInput, Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { placeholder: "Placeholder..." },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    type: {
      control: "select",
      options: ["text", "password", "email", "number", "tel", "url", "search"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

/* ── Basic ────────────────────────────────────────────────────────────────── */
export const Basic: Story = {};

export const WithLabel: Story = {
  args: { label: "Tên đăng nhập", placeholder: "Nhập tên đăng nhập" },
};

export const WithHint: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    hint: "Chúng tôi sẽ không chia sẻ email của bạn.",
    type: "email",
  },
};

export const WithError: Story = {
  args: {
    label: "Tên đăng nhập",
    placeholder: "Nhập tên đăng nhập",
    error: "Tên đăng nhập đã được sử dụng.",
    defaultValue: "john_doe",
  },
};

/* ── Password ─────────────────────────────────────────────────────────────── */
export const Password: Story = {
  args: {
    label: "Mật khẩu",
    type: "password",
    placeholder: "Nhập mật khẩu",
    hint: "Tối thiểu 6 ký tự.",
  },
};

/* ── Number ───────────────────────────────────────────────────────────────── */
export const NumberInput: Story = {
  args: {
    label: "Tuổi",
    type: "number",
    placeholder: "25",
    min: 1,
    max: 120,
  },
};

/* ── Adornments ───────────────────────────────────────────────────────────── */
export const StartAdornment: Story = {
  args: {
    label: "Tìm kiếm",
    prefixIcon: <Search />,
    placeholder: "Tìm kiếm...",
  },
};

export const EndAdornment: Story = {
  args: {
    label: "Email",
    suffixIcon: <Mail />,
    placeholder: "you@example.com",
    type: "email",
  },
};

export const BothAdornments: Story = {
  args: {
    label: "Tên người dùng",
    prefixIcon: <User />,
    suffixIcon: "@example.com",
    placeholder: "username",
  },
};

/* ── Clearable ────────────────────────────────────────────────────────────── */
export const Clearable: Story = {
  render: (args) => {
    const [value, setValue] = useState("Nội dung có thể xóa");
    return (
      <Input
        {...args}
        label="Tìm kiếm"
        value={value}
        clearable
        onChange={(e) => setValue(e.target.value)}
        onClear={() => setValue("")}
        placeholder="Nhập để tìm kiếm..."
      />
    );
  },
};

/* ── Sizes ────────────────────────────────────────────────────────────────── */
export const Sizes: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Input size="sm" label="Small" placeholder="size sm" />
      <Input size="md" label="Medium (default)" placeholder="size md" />
      <Input size="lg" label="Large" placeholder="size lg" />
    </div>
  ),
};

/* ── States ───────────────────────────────────────────────────────────────── */
export const States: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Input label="Default" placeholder="Default" />
      <Input label="Disabled" placeholder="Disabled" disabled />
      <Input label="Read only" value="Không thể chỉnh sửa" readOnly />
      <Input
        label="Error"
        placeholder="Error"
        error="Trường này là bắt buộc."
      />
    </div>
  ),
};

/* ── FloatingLabel ────────────────────────────────────────────────────────── */
export const FloatingLabel = {
  render: () => (
    <div className="flex w-72 flex-col gap-6">
      <FloatingLabelInput label="Tên đăng nhập" />
      <FloatingLabelInput label="Email" type="email" />
      <FloatingLabelInput label="Mật khẩu" type="password" />
      <FloatingLabelInput label="Tìm kiếm" prefixIcon={<Search />} />
      <FloatingLabelInput
        label="Trường bắt buộc"
        error="Không được để trống."
      />
      <FloatingLabelInput label="Có sẵn giá trị" defaultValue="john_doe" />
    </div>
  ),
};
