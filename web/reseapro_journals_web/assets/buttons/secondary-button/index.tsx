"use client";

import type { ReactNode } from "react";
import ButtonBase from "../ButtonBase";
import type { ButtonBaseProps } from "../types";
import SecondaryLeftIcon from "./left-icon";

export { default as SecondaryLeftIcon } from "./left-icon";
export { default as SecondaryRightIcon } from "./right-icon";

export type SecondaryButtonProps = Omit<ButtonBaseProps, "children"> & {
  children?: ButtonBaseProps["children"];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function SecondaryButton({
  children = "Login / Register",
  leftIcon = <SecondaryLeftIcon />,
  rightIcon,
  ...props
}: SecondaryButtonProps) {
  return (
    <ButtonBase
      {...props}
      variant="secondary"
      leadingIcon={leftIcon}
      trailingIcon={rightIcon}
    >
      {children}
    </ButtonBase>
  );
}
