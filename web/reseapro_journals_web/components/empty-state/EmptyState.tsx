"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import PrimaryButton from "@/assets/buttons/primary-button";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import styles from "./empty-state.module.css";

export type EmptyStateProps = {
  title?: ReactNode;
  description?: ReactNode;
  href?: string;
  buttonLabel?: string;
  className?: string;
};

const defaultTitle = "Oops... There’s nothing here, yet.";
const defaultDescription = "We couldn't find anything here. Try again later or explore all journals.";

export default function EmptyState({
  title = defaultTitle,
  description = defaultDescription,
  href = "/journals",
  buttonLabel = "Go to journals",
  className = "",
}: EmptyStateProps) {
  const router = useRouter();

  return (
    <section className={`${styles.state} ${className}`.trim()} aria-label={typeof title === "string" ? title : "Empty state"}>
      <Image
        src="/images/Frame.svg"
        alt=""
        aria-hidden="true"
        className={styles.illustration}
        width={372}
        height={255}
      />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      <PrimaryButton
        className={styles.button}
        leftIcon={null}
        onClick={() => router.push(href)}
        rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
        size="md"
        style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
        type="button"
      >
        {buttonLabel}
      </PrimaryButton>
    </section>
  );
}
