"use client";

import { useEffect, useState } from "react";
import { IconButton } from "@/assets/buttons";
import styles from "./back-to-top.module.css";

function ArrowUpIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M8 13V3m0 0L3.75 7.25M8 3l4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [returningToTop, setReturningToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const footer = document.querySelector("footer");
      const button = document.querySelector('[aria-label="Back to top"]');
      const footerTop = footer?.getBoundingClientRect().top;
      const buttonBottom = button?.getBoundingClientRect().bottom ?? window.innerHeight;
      const footerDoesNotOverlap = footerTop === undefined || footerTop >= buttonBottom;
      if (returningToTop && window.scrollY === 0) setReturningToTop(false);
      setVisible((window.scrollY > 300 || returningToTop) && footerDoesNotOverlap);
    };
    const finishScroll = () => setReturningToTop(false);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    window.addEventListener("scrollend", finishScroll);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      window.removeEventListener("scrollend", finishScroll);
    };
  }, [returningToTop]);

  return (
    <IconButton
      className={`${styles.backToTop} ${visible ? styles.visible : ""}`}
      label="Back to top"
      icon={<ArrowUpIcon />}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      disabled={!visible}
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setReturningToTop(true);
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }}
    />
  );
}
