"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import InfoIcon from "@/assets/icons/journal-icon/info.svg";
import styles from "./journal-detail.module.css";

type TooltipPosition = {
  left: number;
  bottom: number;
  arrowLeft: number;
};

export default function JournalMetricInfo({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useId();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const open = hovered || pinned;

  const cancelHoverClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const scheduleHoverClose = () => {
    cancelHoverClose();
    closeTimerRef.current = setTimeout(() => setHovered(false), 250);
  };

  const updatePosition = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const width = Math.min(356, window.innerWidth - 32);
    const triggerCenter = rect.left + rect.width / 2;
    const left = Math.max(16, Math.min(triggerCenter - width * 0.78, window.innerWidth - width - 16));
    const arrowLeft = Math.max(16, Math.min(triggerCenter - left - 8, width - 24));

    setPosition({
      left,
      bottom: window.innerHeight - rect.top + 20,
      arrowLeft,
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHovered(false);
        setPinned(false);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target) || tooltipRef.current?.contains(target)) return;
      setHovered(false);
      setPinned(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  const showOnHoverOrFocus = () => {
    cancelHoverClose();
    updatePosition();
    setHovered(true);
  };

  return (
    <>
      <button
        aria-controls={open ? tooltipId : undefined}
        aria-expanded={open}
        aria-label={`More about ${title}`}
        className={`${styles.metricInfoButton} ${open ? styles.metricInfoButtonOpen : ""}`}
        onBlur={scheduleHoverClose}
        onClick={() => {
          updatePosition();
          setPinned((value) => !value);
        }}
        onFocus={showOnHoverOrFocus}
        onMouseEnter={showOnHoverOrFocus}
        onMouseLeave={scheduleHoverClose}
        ref={buttonRef}
        type="button"
      >
        <Image alt="" aria-hidden="true" height={20} src={InfoIcon} width={20} />
      </button>
      {open && position ? (
        <>
          <div
            className={styles.metricInfoTooltip}
            id={tooltipId}
            role="tooltip"
            onMouseEnter={showOnHoverOrFocus}
            onMouseLeave={scheduleHoverClose}
            ref={tooltipRef}
            style={{
              bottom: `${position.bottom}px`,
              left: `${position.left}px`,
              "--metric-tooltip-arrow-left": `${position.arrowLeft}px`,
            } as CSSProperties & { "--metric-tooltip-arrow-left": string }}
          >
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </>
      ) : null}
    </>
  );
}
