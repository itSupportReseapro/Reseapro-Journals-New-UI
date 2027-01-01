"use client";

import { useEffect, useRef, useState } from "react";
import ButtonBase from "@/assets/buttons/ButtonBase";
import styles from "./article-detail.module.css";

function DownloadIcon() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.75v8m0 0 3-3m-3 3-3-3M2.5 10.25v3.25h11v-3.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ShareIcon() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="11.75" cy="3" r="1.75" stroke="currentColor" strokeWidth="1.4"/><circle cx="4" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.4"/><circle cx="11.75" cy="13" r="1.75" stroke="currentColor" strokeWidth="1.4"/><path d="m5.6 7.1 4.55-3.05M5.6 8.9l4.55 3.05" stroke="currentColor" strokeWidth="1.4"/></svg>;
}

const shareOptions = [
  { name: "Instagram", symbol: "◎", platform: "instagram" },
  { name: "X.com", symbol: "𝕏", platform: "x" },
  { name: "Facebook", symbol: "f", platform: "facebook" },
  { name: "Linked In", symbol: "in", platform: "linkedin" },
  { name: "WhatsApp", symbol: "◉", platform: "whatsapp" },
];

export default function ArticleActions({ downloadUrl }: { downloadUrl?: string | null }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function shareUrl(platform: string) {
    const pageUrl = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    if (platform === "x") return `https://twitter.com/intent/tweet?url=${pageUrl}&text=${title}`;
    if (platform === "facebook") return `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
    if (platform === "linkedin") return `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
    if (platform === "whatsapp") return `https://wa.me/?text=${title}%20${pageUrl}`;
    return undefined;
  }

  return (
    <div className={styles.articleActions}>
      <ButtonBase className={styles.actionButton} variant="secondary" size="sm" disabled={!downloadUrl} title={!downloadUrl ? "The article PDF link will be available soon" : undefined} trailingIcon={<DownloadIcon />} onClick={() => downloadUrl && window.open(downloadUrl, "_blank", "noopener,noreferrer")}>
        Download PDF
      </ButtonBase>
      <div className={styles.shareWrap} ref={menuRef}>
        <ButtonBase className={styles.actionButton} variant="tertiary" size="sm" aria-haspopup="menu" aria-expanded={open} trailingIcon={<ShareIcon />} onClick={() => setOpen((value) => !value)}>Share</ButtonBase>
        <div className={`${styles.shareMenu} ${open ? styles.shareMenuOpen : ""}`} role="menu" aria-hidden={!open}>
          {shareOptions.map((option) => {
            return option.platform !== "instagram" ? (
              <button key={option.platform} type="button" role="menuitem" onClick={() => { window.open(shareUrl(option.platform), "_blank", "noopener,noreferrer"); setOpen(false); }}>
                <span className={`${styles.shareSymbol} ${styles[`share${option.platform}`]}`} aria-hidden="true">{option.symbol}</span>{option.name}
              </button>
            ) : (
              <button key={option.platform} type="button" role="menuitem" onClick={() => { void copyLink(); setOpen(false); }}>
                <span className={`${styles.shareSymbol} ${styles.shareinstagram}`} aria-hidden="true">{option.symbol}</span>{option.name}
              </button>
            );
          })}
          <button type="button" role="menuitem" onClick={() => { void copyLink(); setOpen(false); }}>
            <span className={styles.shareSymbol} aria-hidden="true">↗</span>{copied ? "Link copied" : "Copy Link"}
          </button>
        </div>
      </div>
      <span className={styles.shareStatus} aria-live="polite">{copied ? "Article link copied" : ""}</span>
    </div>
  );
}
