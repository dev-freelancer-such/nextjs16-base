import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Blockquote,
  Caption,
  Code,
  Display,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Label,
  Large,
  Lead,
  List,
  Muted,
  OrderedList,
  Overline,
  P,
  Pre,
  Small,
} from "./Typography";

const meta: Meta = {
  title: "UI/Typography",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj;

export const AllVariants: Story = {
  name: "All variants",
  render: () => (
    <div className="flex max-w-2xl flex-col gap-10">
      <section className="flex flex-col gap-3">
        <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          Headings
        </span>
        <Display>Display — The quick brown fox</Display>
        <H1>H1 — The quick brown fox</H1>
        <H2>H2 — The quick brown fox</H2>
        <H3>H3 — The quick brown fox</H3>
        <H4>H4 — The quick brown fox</H4>
        <H5>H5 — The quick brown fox</H5>
        <H6>H6 — The quick brown fox</H6>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          Body
        </span>
        <Lead>Lead — intro paragraph, slightly larger and muted.</Lead>
        <P>
          P — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </P>
        <Large>Large — emphasized body text, semibold.</Large>
        <Small>Small — fine print, helper text, or metadata.</Small>
        <Muted>Muted — secondary/helper text in a quieter color.</Muted>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          UI Labels
        </span>
        <Overline>Overline — eyebrow text</Overline>
        <Label>Label — form label or tight UI text</Label>
        <Caption>Caption — image or table caption</Caption>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          Code
        </span>
        <P>
          Inline <Code>Code</Code> inside a paragraph.
        </P>
        <Pre>{`const greeting = "Hello, world!";
console.log(greeting);`}</Pre>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-muted-foreground border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          Blockquote
        </span>
        <Blockquote>
          &ldquo;Design is not just what it looks like and feels like. Design is
          how it works.&rdquo; — Steve Jobs
        </Blockquote>
      </section>

      <section className="flex flex-col gap-1">
        <span className="text-muted-foreground mb-2 border-b pb-1 text-xs font-semibold tracking-widest uppercase">
          Lists
        </span>
        <div className="flex gap-16">
          <List>
            <li>Tailwind CSS v4</li>
            <li>shadcn/ui</li>
            <li>Storybook v10</li>
          </List>
          <OrderedList>
            <li>Install deps</li>
            <li>Configure tokens</li>
            <li>Build components</li>
          </OrderedList>
        </div>
      </section>
    </div>
  ),
};
