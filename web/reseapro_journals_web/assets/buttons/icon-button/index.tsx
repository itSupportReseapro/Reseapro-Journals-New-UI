"use client";

import Image from "next/image";
import SearchIcon from "../../icons/button-icon/search.svg";
import ButtonBase from "../ButtonBase";
import styles from "../button.module.css";
import type { ButtonBaseProps } from "../types";

export type IconButtonProps = Omit<ButtonBaseProps, "children"> & {
  label?: string;
};

export default function IconButton({ label = "Search", ...props }: IconButtonProps) {
  return (
    <ButtonBase
      {...props}
      aria-label={label}
      variant="icon"
      leadingIcon={<Image src={SearchIcon} alt="" aria-hidden="true" />}
    >
      <span className={styles.visuallyHidden}>{label}</span>
    </ButtonBase>
  );
}
