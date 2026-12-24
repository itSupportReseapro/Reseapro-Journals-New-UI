"use client";

import Image from "next/image";
import { PrimaryButton } from "@/assets/buttons";
import SubmitArrowIcon from "@/assets/icons/navbar-icon/arrow-up-right.svg";
import styles from "./navbar.module.css";

export default function SubmitManuscriptButton({
  label = "Submit Manuscript",
  className = "",
  ...props
}: {
  label?: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <PrimaryButton
      {...props}
      className={`${styles.submitButton} ${className}`.trim()}
      leftIcon={null}
      rightIcon={<Image src={SubmitArrowIcon} width={20} height={20} alt="" aria-hidden="true" />}
      size="md"
    >
      {label}
    </PrimaryButton>
  );
}
