"use client";

import * as React from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

const ALLOWED_KEYS = [
  "Backspace",
  "Delete",
  "ArrowLeft",
  "ArrowRight",
  "Tab",
  "Home",
  "End",
];

export interface PhoneInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  defaultCountry?: string;
  disabled?: boolean;
  id?: string;
}

export function PhoneInputField({
  value,
  onChange,
  defaultCountry = "vn",
  disabled,
  id,
}: PhoneInputFieldProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!/[\d]/.test(e.key) && !ALLOWED_KEYS.includes(e.key)) {
      e.preventDefault();
    }
  }

  return (
    <PhoneInput
      defaultCountry={defaultCountry}
      value={value}
      onChange={onChange}
      disabled={disabled}
      inputProps={{
        id,
        inputMode: "numeric",
        onKeyDown: handleKeyDown,
      }}
      style={{ width: "100%" }}
    />
  );
}
