import type { HTMLAttributes, ReactNode } from "react";

export type CardVariant = "plain" | "outlined" | "elevated";
export type CardPadding = "none" | "sm" | "md" | "lg";
export type CardRadius = "sm" | "md" | "lg";
export type CardElement = "div" | "article" | "section";

export type CardProps = HTMLAttributes<HTMLElement> & {
  as?: CardElement;
  children?: ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  radius?: CardRadius;
};
