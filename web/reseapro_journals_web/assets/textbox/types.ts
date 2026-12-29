import type { InputHTMLAttributes, ReactNode } from "react";

export type InputFieldStatus = "default" | "error" | "success" | "loading";
export type InputFieldPreviewState = "hover" | "focused";

export type InputFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  label?: string;
  helperText?: string;
  status?: InputFieldStatus;
  statusMessage?: string;
  previewState?: InputFieldPreviewState;
  inputSize?: "sm" | "md" | "lg";
  controlClassName?: string;
  endAdornment?: ReactNode;
};
