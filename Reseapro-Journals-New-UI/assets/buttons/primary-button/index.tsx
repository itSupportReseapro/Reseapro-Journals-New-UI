"use client";

import type { ReactNode } from "react";
import ButtonBase from "../ButtonBase";
import type { ButtonBaseProps } from "../types";
import PrimaryLeftIcon from "./left-icon";

export { default as PrimaryLeftIcon } from "./left-icon";
export { default as PrimaryRightIcon } from "./right-icon";

export type PrimaryButtonProps = Omit<ButtonBaseProps, "children"> & {
  children?: ButtonBaseProps["children"];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function PrimaryButton({
  children = "Login / Register",
  leftIcon = <PrimaryLeftIcon />,
  rightIcon,
  ...props
}: PrimaryButtonProps) {
  return (
    <ButtonBase
      {...props}
      variant="primary"
      leadingIcon={leftIcon}
      trailingIcon={rightIcon}
    >
      {children}
    </ButtonBase>
  );
}
