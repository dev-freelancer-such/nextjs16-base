"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isValidPhoneNumber } from "libphonenumber-js";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button/Button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form/Form";
import { Input, type InputProps } from "@/components/ui/input/Input";
import {
  PhoneInputField,
  type PhoneInputFieldProps,
} from "@/components/ui/input/PhoneInputField";
import { cn } from "@/lib/utils";
import { Lock, Phone, User } from "lucide-react";

/* ── Zod schema (built dynamically based on which fields are shown) ───────── */
function buildSchema(
  showUsername: boolean,
  showPassword: boolean,
  showPhone: boolean
) {
  return z.object({
    username: showUsername
      ? z.string().min(3, "Tên đăng nhập tối thiểu 3 ký tự")
      : z.string(),
    password: showPassword
      ? z.string().min(6, "Mật khẩu tối thiểu 6 ký tự")
      : z.string(),
    phone: showPhone
      ? z.string().refine(isValidPhoneNumber, "Số điện thoại không hợp lệ")
      : z.string(),
  });
}

type RegisterValues = { username: string; password: string; phone: string };

/* ── Props ────────────────────────────────────────────────────────────────── */
export interface RegisterFormProps {
  /** Block 1: replace or add a custom header element */
  header?: React.ReactElement;

  /** Block 2 — field visibility (default: true = shown + validated) */
  showUsername?: boolean;
  showPassword?: boolean;
  /** Show password eye toggle icon */
  showPasswordToggle?: boolean;
  showPhone?: boolean;
  /** Kiểu input số điện thoại:
   *  - "plain" (default): input thường type=tel, bàn phím số trên mobile
   *  - "international": dropdown chọn mã vùng quốc gia
   */
  phoneInputVariant?: "plain" | "international";

  /** Override props cho từng field input */
  usernameInputProps?: Omit<InputProps, "value" | "onChange" | "name">;
  passwordInputProps?: Omit<InputProps, "value" | "onChange" | "name" | "type">;
  phoneInputProps?: Omit<
    InputProps,
    "value" | "onChange" | "name" | "type" | "inputMode"
  >;
  phoneIntlInputProps?: Omit<PhoneInputFieldProps, "value" | "onChange">;

  /** Block 3: replace the default submit button with a custom element.
   *  Will receive `type="submit"` and `disabled` via cloneElement. */
  submitButton?: React.ReactElement<Record<string, unknown>>;

  /** Called with form values on successful submit */
  onSubmit?: (values: RegisterValues) => void | Promise<void>;

  className?: string;
}

/* ── Component ────────────────────────────────────────────────────────────── */
export function RegisterForm({
  header,
  showUsername = true,
  showPassword = true,
  showPasswordToggle = true,
  showPhone = true,
  phoneInputVariant = "plain",
  usernameInputProps,
  passwordInputProps,
  phoneInputProps,
  phoneIntlInputProps,
  submitButton,
  onSubmit,
  className,
}: RegisterFormProps) {
  const schema = React.useMemo(
    () => buildSchema(showUsername, showPassword, showPhone),
    [showUsername, showPassword, showPhone]
  );

  const form = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: "", password: "", phone: "" },
  });

  async function submit(values: RegisterValues) {
    await onSubmit?.(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(submit)}
        noValidate
        className={cn("flex flex-col gap-6", className)}
      >
        {/* ── Block 1: Header ───────────────────────────────────────────── */}
        {header && <div>{header}</div>}

        {/* ── Block 2: Fields ───────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          {showUsername && (
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên đăng nhập</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập tên đăng nhập"
                      autoComplete="username"
                      prefixIcon={<User />}
                      className="bg-transparent"
                      {...usernameInputProps}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {showPassword && (
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu</FormLabel>
                  <FormControl>
                    <Input
                      type={showPasswordToggle ? "password" : "text"}
                      placeholder="Nhập mật khẩu"
                      autoComplete="new-password"
                      prefixIcon={<Lock />}
                      className="bg-transparent"
                      {...passwordInputProps}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {showPhone && (
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại</FormLabel>
                  <FormControl>
                    {phoneInputVariant === "international" ? (
                      <PhoneInputField
                        value={field.value}
                        onChange={field.onChange}
                        {...phoneIntlInputProps}
                      />
                    ) : (
                      <Input
                        type="number"
                        inputMode="numeric"
                        placeholder="0901234567"
                        autoComplete="tel"
                        prefixIcon={<Phone />}
                        className="bg-transparent"
                        {...phoneInputProps}
                        onKeyDown={(e) => {
                          if (
                            !/[\d]/.test(e.key) &&
                            ![
                              "Backspace",
                              "Delete",
                              "ArrowLeft",
                              "ArrowRight",
                              "Tab",
                              "Home",
                              "End",
                            ].includes(e.key)
                          ) {
                            e.preventDefault();
                          }
                        }}
                        {...field}
                      />
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        {/* ── Block 3: Submit button ─────────────────────────────────────── */}
        {submitButton ? (
          React.cloneElement(submitButton, {
            type: "submit",
            disabled:
              form.formState.isSubmitting || !!submitButton.props.disabled,
          })
        ) : (
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full"
          >
            {form.formState.isSubmitting ? "Đang xử lý..." : "Đăng ký"}
          </Button>
        )}
      </form>
    </Form>
  );
}
