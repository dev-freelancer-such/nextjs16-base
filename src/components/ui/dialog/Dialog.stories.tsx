import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RegisterForm } from "@/components/form/register";
import { Button } from "../button/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

const meta: Meta = {
  title: "UI/Dialog",
  parameters: { layout: "centered" },
};

export default meta;

/* ── Basic ────────────────────────────────────────────────────────────────── */
export const Basic: StoryObj = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Open Dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>
            This is a description of what this dialog is about. It provides
            additional context to help the user understand.
          </DialogDescription>
        </DialogHeader>
        <p className="text-muted-foreground text-sm">
          Main content goes here. You can place any components or text inside.
        </p>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/* ── Destructive ──────────────────────────────────────────────────────────── */
export const Destructive: StoryObj = {
  render: () => (
    <Dialog>
      <DialogTrigger
        render={<Button variant="destructive">Delete Account</Button>}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button variant="destructive">Delete Account</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/* ── No Close Button ──────────────────────────────────────────────────────── */
export const NoCloseButton: StoryObj = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open (no ×)</Button>} />
      <DialogContent hideCloseButton>
        <DialogHeader>
          <DialogTitle>Confirmation Required</DialogTitle>
          <DialogDescription>
            Please choose an option below to continue.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Dismiss</Button>} />
          <Button>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/* ── Non-modal ────────────────────────────────────────────────────────────── */
export const NonModal: StoryObj = {
  render: () => (
    <Dialog modal={false}>
      <DialogTrigger
        render={<Button variant="secondary">Open Non-modal</Button>}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Non-modal Dialog</DialogTitle>
          <DialogDescription>
            You can still interact with the rest of the page while this is open.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button>Close</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/* ── With Register Form ───────────────────────────────────────────────────── */
export const WithRegisterForm: StoryObj = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Đăng ký tài khoản</Button>} />
      <DialogContent>
        <RegisterForm
          header={
            <DialogHeader>
              <DialogTitle>Tạo tài khoản mới</DialogTitle>
              <DialogDescription>
                Điền thông tin bên dưới để tạo tài khoản.
              </DialogDescription>
            </DialogHeader>
          }
          onSubmit={(values) => {
            console.log("Register:", values);
          }}
        />
      </DialogContent>
    </Dialog>
  ),
};
