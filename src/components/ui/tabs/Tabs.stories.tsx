import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

// ─── AllVariants ─────────────────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => (
    <div className="flex w-[560px] flex-col gap-12">
      {/* Default (pill) variant */}
      <section className="flex flex-col gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          Default
        </p>
        <Tabs defaultValue="tab1">
          <TabsList variant="default">
            <TabsTrigger value="tab1">Account</TabsTrigger>
            <TabsTrigger value="tab2">Password</TabsTrigger>
            <TabsTrigger value="tab3">Billing</TabsTrigger>
            <TabsTrigger value="tab4" disabled>
              Disabled
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className="p-4">
            <p className="text-sm">
              Manage your account settings and preferences.
            </p>
          </TabsContent>
          <TabsContent value="tab2" className="p-4">
            <p className="text-sm">
              Change your password and security settings.
            </p>
          </TabsContent>
          <TabsContent value="tab3" className="p-4">
            <p className="text-sm">View and manage your billing information.</p>
          </TabsContent>
        </Tabs>
      </section>

      {/* Line variant */}
      <section className="flex flex-col gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          Line
        </p>
        <Tabs defaultValue="tab1">
          <TabsList variant="line">
            <TabsTrigger value="tab1">Overview</TabsTrigger>
            <TabsTrigger value="tab2">Analytics</TabsTrigger>
            <TabsTrigger value="tab3">Reports</TabsTrigger>
            <TabsTrigger value="tab4" disabled>
              Disabled
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className="pt-4">
            <p className="text-sm">Overview content goes here.</p>
          </TabsContent>
          <TabsContent value="tab2" className="pt-4">
            <p className="text-sm">Analytics data and charts.</p>
          </TabsContent>
          <TabsContent value="tab3" className="pt-4">
            <p className="text-sm">Generated reports and exports.</p>
          </TabsContent>
        </Tabs>
      </section>

      {/* Vertical layout */}
      <section className="flex flex-col gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          Vertical
        </p>
        <Tabs defaultValue="tab1" orientation="vertical">
          <div className="flex gap-4">
            <TabsList variant="default">
              <TabsTrigger value="tab1">Profile</TabsTrigger>
              <TabsTrigger value="tab2">Notifications</TabsTrigger>
              <TabsTrigger value="tab3">Integrations</TabsTrigger>
            </TabsList>
            <div className="flex-1">
              <TabsContent value="tab1" className="p-4">
                <p className="text-sm">Edit your public profile information.</p>
              </TabsContent>
              <TabsContent value="tab2" className="p-4">
                <p className="text-sm">
                  Configure how you receive notifications.
                </p>
              </TabsContent>
              <TabsContent value="tab3" className="p-4">
                <p className="text-sm">Connect third-party integrations.</p>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </section>

      {/* Vertical line variant */}
      <section className="flex flex-col gap-4">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          Vertical — Line
        </p>
        <Tabs defaultValue="tab1" orientation="vertical">
          <div className="flex gap-6">
            <TabsList variant="line">
              <TabsTrigger value="tab1">General</TabsTrigger>
              <TabsTrigger value="tab2">Security</TabsTrigger>
              <TabsTrigger value="tab3">Privacy</TabsTrigger>
            </TabsList>
            <div className="flex-1">
              <TabsContent value="tab1" className="pl-2">
                <p className="text-sm">General settings and configuration.</p>
              </TabsContent>
              <TabsContent value="tab2" className="pl-2">
                <p className="text-sm">Security keys and two-factor auth.</p>
              </TabsContent>
              <TabsContent value="tab3" className="pl-2">
                <p className="text-sm">Data privacy and cookie preferences.</p>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </section>
    </div>
  ),
};
