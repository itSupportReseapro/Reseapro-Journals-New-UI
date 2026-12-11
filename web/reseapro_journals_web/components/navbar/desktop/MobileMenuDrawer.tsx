"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PrimaryButton, SecondaryButton } from "@/assets/buttons";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import SubmitArrowIcon from "@/assets/icons/navbar-icon/arrow-up-right.svg";
import AdvancedSearchIcon from "@/assets/icons/navbar-icon/advance-search.svg";
import CloseIcon from "@/assets/icons/navbar-icon/cross-icon.svg";
import LoginIcon from "@/assets/icons/navbar-icon/login-icon.svg";
import NavEntry from "./NavEntry";
import styles from "./navbar.module.css";
import type { NavbarItem } from "./types";

type MobileMenuDrawerProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  navigationItems: NavbarItem[];
  loginLabel: string;
  loginHref?: string;
  submitLabel: string;
  submitHref?: string;
  advanceSearchLabel: string;
  advanceSearchHref?: string;
  onNavigate: (href?: string) => void;
};

export default function MobileMenuDrawer({
  isOpen,
  onOpenChange,
  navigationItems,
  loginLabel,
  loginHref,
  submitLabel,
  submitHref,
  advanceSearchLabel,
  advanceSearchHref,
  onNavigate,
}: MobileMenuDrawerProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousActiveElement instanceof HTMLElement && previousActiveElement.isConnected) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onOpenChange]);

  function closeMenu() {
    setOpenDropdownId(null);
    onOpenChange(false);
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={`${styles.mobileMenuLayer} ${isOpen ? styles.mobileMenuLayerOpen : ""}`}
      inert={!isOpen}
    >
      <button
        aria-hidden="true"
        aria-label="Close menu"
        className={styles.mobileMenuBackdrop}
        onClick={closeMenu}
        tabIndex={-1}
        type="button"
      />
      <div
        aria-label="Mobile navigation menu"
        aria-modal={isOpen || undefined}
        className={styles.mobileMenu}
        id="mobile-navigation-dialog"
        ref={dialogRef}
        role="dialog"
      >
        <div className={styles.mobileMenuHeader}>
          <Link
            aria-label="Reseapro Journals home"
            className={styles.mobileMenuLogoLink}
            href="/"
          >
            <Image
              alt=""
              className={styles.mobileMenuLogo}
              height={28}
              src={ReseaproLogo}
              width={147}
            />
          </Link>
          <button
            aria-label="Close menu"
            className={styles.mobileMenuClose}
            onClick={closeMenu}
            ref={closeButtonRef}
            type="button"
          >
            <Image src={CloseIcon} width={16} height={16} alt="" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className={styles.mobileNavigation}>
          {navigationItems.map((item, index) => {
            const dropdownId = item.id ?? `${item.label}-${index}`;

            return (
              <NavEntry
                isOpen={openDropdownId === dropdownId}
                item={item}
                key={item.id ?? `${item.label}-${index}`}
                onDropdownToggle={(isDropdownOpen) => {
                  setOpenDropdownId(isDropdownOpen ? dropdownId : null);
                }}
                onLinkClick={closeMenu}
              />
            );
          })}
        </nav>
        <div className={styles.mobileMenuActions}>
          <SecondaryButton
            className={styles.loginButton}
            leftIcon={<Image src={LoginIcon} width={20} height={20} alt="" />}
            onClick={() => onNavigate(loginHref)}
            size="md"
          >
            {loginLabel}
          </SecondaryButton>
          <PrimaryButton
            className={styles.submitButton}
            leftIcon={null}
            onClick={() => onNavigate(submitHref)}
            rightIcon={<Image src={SubmitArrowIcon} width={20} height={20} alt="" />}
            size="md"
          >
            {submitLabel}
          </PrimaryButton>
          <SecondaryButton
            className={styles.advanceButton}
            leftIcon={<Image src={AdvancedSearchIcon} width={20} height={20} alt="" />}
            onClick={() => onNavigate(advanceSearchHref)}
            rightIcon={null}
            size="md"
          >
            {advanceSearchLabel}
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
