import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Loader2, Mail, Trash2 } from "lucide-react";
import {
  Button,
  LetterFlipButton,
  RainbowButton,
  RevealButton,
  ShadowButton,
  SlideButton,
  SlideUpButton,
} from "./Button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
        "brand",
        "gradient",
        "shine",
        "dark",
        "success",
        "warning",
      ],
    },
    size: {
      control: "select",
      options: [
        "xs",
        "sm",
        "default",
        "lg",
        "xl",
        "2xl",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
        "icon-xl",
      ],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ─── Playground ───────────────────────────────────────────────────────────────
export const Playground: Story = {
  render: (args) => (
    <div className="inline-flex">
      <Button {...args} />
    </div>
  ),
};

// ─── All variants & sizes ─────────────────────────────────────────────────────
export const AllVariants: Story = {
  name: "All variants & sizes",
  render: () => {
    const baseVariants = [
      "default",
      "outline",
      "secondary",
      "ghost",
      "destructive",
      "link",
    ] as const;
    const extVariants = [
      "brand",
      "gradient",
      "shine",
      "dark",
      "success",
      "warning",
    ] as const;
    const sizes = ["xs", "sm", "default", "lg", "xl", "2xl"] as const;
    const iconSizes = [
      "icon-xs",
      "icon-sm",
      "icon",
      "icon-lg",
      "icon-xl",
    ] as const;

    return (
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Base variants
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {baseVariants.map((v) => (
              <Button key={v} variant={v}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </Button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Extended variants
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {extVariants.map((v) => (
              <Button key={v} variant={v}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </Button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Sizes
          </span>
          <div className="flex flex-wrap items-end gap-3">
            {sizes.map((s) => (
              <Button key={s} size={s}>
                Size {s}
              </Button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Icon buttons
          </span>
          <div className="flex flex-wrap items-end gap-3">
            {iconSizes.map((s) => (
              <Button key={s} size={s} variant="outline" aria-label="icon">
                <Mail />
              </Button>
            ))}
            <Button size="icon" variant="destructive" aria-label="delete">
              <Trash2 />
            </Button>
            <Button size="icon" variant="brand" aria-label="mail">
              <Mail />
            </Button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            With icon
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              <Mail /> Send email
            </Button>
            <Button variant="outline">
              <Mail /> Send email
            </Button>
            <Button variant="brand">
              <Mail /> Send email
            </Button>
            <Button variant="destructive">
              <Trash2 /> Delete
            </Button>
            <Button disabled>
              <Loader2 className="animate-spin" /> Loading…
            </Button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            States
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Normal</Button>
            <Button disabled>Disabled</Button>
            <Button aria-invalid="true">Invalid</Button>
            <Button variant="outline" disabled>
              Outline disabled
            </Button>
            <Button variant="success">Success</Button>
            <Button variant="warning">Warning</Button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — SlideButton
          </span>
          <p className="text-muted-foreground text-xs">
            Hover để xem hiệu ứng slide text
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <SlideButton label="Hover me" size="default" variant="dark" />
            <SlideButton label="Send email" size="default" variant="brand" />
            <SlideButton label="Get started" size="lg" variant="gradient" />
            <SlideButton label="Delete" size="default" variant="destructive" />
            <SlideButton label="2XL button" size="2xl" variant="dark" />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — RevealButton (circle expand)
          </span>
          <p className="text-muted-foreground text-xs">
            Hover để xem hiệu ứng circle reveal
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <RevealButton label="Hover me" size="default" variant="dark" />
            <RevealButton
              label="Get started"
              size="lg"
              variant="dark"
              revealColor="bg-brand-500"
            />
            <RevealButton
              label="Subscribe"
              size="xl"
              variant="dark"
              revealColor="bg-gradient-to-r from-brand-500 to-brand-700"
            />
            <RevealButton
              label="Delete"
              size="default"
              variant="outline"
              revealColor="bg-destructive/80"
            />
            <RevealButton
              label="2XL button"
              size="2xl"
              variant="dark"
              revealColor="bg-brand-600"
            />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — SlideUpButton (skew reveal)
          </span>
          <p className="text-muted-foreground text-xs">
            Hover để xem hiệu ứng slide + skew từ dưới
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <SlideUpButton label="Hover me" />
            <SlideUpButton
              label="Get started"
              size="lg"
              hoverColor="bg-brand-500"
            />
            <SlideUpButton
              label="Subscribe"
              size="xl"
              hoverColor="bg-gradient-to-r from-brand-500 to-brand-700"
            />
            <SlideUpButton label="Delete" hoverColor="bg-destructive" />
            <SlideUpButton
              label="Dark"
              variant="dark"
              hoverColor="bg-brand-600"
            />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — ShadowButton (3D shadow)
          </span>
          <p className="text-muted-foreground text-xs">
            Hover để xem hiệu ứng bật 3D
          </p>
          <div className="flex flex-wrap items-end gap-6">
            <ShadowButton label="Hover me" />
            <ShadowButton label="Get started" size="lg" />
            <ShadowButton label="Subscribe" size="xl" variant="default" />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — LetterFlipButton (per-letter rotate)
          </span>
          <p className="text-muted-foreground text-xs">
            Hover để xem từng chữ xoay
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <LetterFlipButton label="Hover me" />
            <LetterFlipButton label="Get started" size="lg" />
            <LetterFlipButton
              label="Subscribe now"
              size="xl"
              variant="default"
            />
            <LetterFlipButton label="Dark mode" variant="dark" />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
            Animated — RainbowButton (gradient border + shine)
          </span>
          <p className="text-muted-foreground text-xs">
            Viền 7 màu xoay liên tục, button phồng xẹp, tia sáng chạy qua lại
          </p>
          <div className="flex flex-wrap items-end gap-6">
            <RainbowButton>Get started</RainbowButton>
            <RainbowButton size="lg">Subscribe now</RainbowButton>
            <RainbowButton size="xl">Join us today</RainbowButton>
            <RainbowButton size="2xl">2XL Rainbow</RainbowButton>
            <RainbowButton size="sm">Small</RainbowButton>
          </div>
        </section>
      </div>
    );
  },
};
