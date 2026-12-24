"use client";

import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import SearchIcon from "../../icons/button-icon/search.svg";
import ButtonBase from "../ButtonBase";
import styles from "../button.module.css";

export type IconButtonProps = Omit<
  ComponentProps<typeof ButtonBase>,
  "children" | "leadingIcon" | "variant"
> & {
  children?: ReactNode;
  icon?: ReactNode;
  label?: string;
  text?: ReactNode;
};

export default function IconButton({
  children,
  icon,
  label = "Search",
  text,
  ...props
}: IconButtonProps) {
  const visibleContent = text ?? children;
  const leadingIcon = icon === undefined && visibleContent === undefined
    ? <Image src={SearchIcon} alt="" aria-hidden="true" />
    : icon;

  return (
    <ButtonBase
      {...props}
      aria-label={label}
      variant="icon"
      leadingIcon={leadingIcon}
    >
      {visibleContent ?? <span className={styles.visuallyHidden}>{label}</span>}
    </ButtonBase>
  );
}
