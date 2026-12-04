"use client";

import type { ReactNode } from "react";
import ButtonBase from "../ButtonBase";
import type { ButtonBaseProps } from "../types";
import TertiaryRightIcon from "./right-icon";

export { default as TertiaryLeftIcon } from "./left-icon";
export { default as TertiaryRightIcon } from "./right-icon";

export type TertiaryButtonProps = Omit<ButtonBaseProps, "children"> & {
  children?: ButtonBaseProps["children"];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function TertiaryButton({
  children = "Button Text",
  leftIcon,
  rightIcon = <TertiaryRightIcon />,
  ...props
}: TertiaryButtonProps) {
  return (
    <ButtonBase
      {...props}
      variant="tertiary"
      leadingIcon={leftIcon}
      trailingIcon={rightIcon}
    >
      {children}
    </ButtonBase>
  );
}
