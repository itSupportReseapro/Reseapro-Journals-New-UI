"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Form } from "@/assets/forms";
import PrimaryButton from "@/assets/buttons/primary-button";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import ArrowIconBlue from "@/assets/icons/button-icon/arrow-up-right.svg";
import FooterLogo from "@/assets/branding/footer/footer-logo.svg";
import InputField from "@/assets/textbox/InputField";
import { defaultSiteFooterContent } from "./site-footer-content";
import styles from "./site-footer.module.css";
import type { SiteFooterLink, SiteFooterProps } from "./types";

function FooterTextLink({ href, label }: SiteFooterLink) {
  return href ? <a href={href}>{label}</a> : <span>{label}</span>;
}

export default function SiteFooter({
  content = defaultSiteFooterContent,
  onSubscribe,
}: SiteFooterProps) {
  const [email, setEmail] = useState("");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSubscribe) return;

    try {
      await onSubscribe(email.trim());
      setSubscriptionMessage("Thanks for subscribing.");
      setEmail("");
    } catch {
      setSubscriptionMessage("We could not subscribe you. Please try again.");
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Image alt="Reseapro Journals" className={styles.logo} src={FooterLogo} />
            <p>{content.brandDescription}</p>
          </div>

          <div className={styles.subscribe}>
            <h2>{content.newsletterTitle}</h2>
            <Form className={styles.subscribeForm} onSubmit={handleSubscribe}>
              <InputField
                aria-label={content.newsletterPlaceholder}
                className={styles.subscribeInput}
                controlClassName={styles.subscribeInputControl}
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={content.newsletterPlaceholder}
                required
                type="email"
                value={email}
                inputSize="sm"
              />
              <PrimaryButton
                className={styles.subscribeButton}
                leftIcon={null}
                rightIcon={(
                  <>
                    <Image alt="" aria-hidden="true" className={styles.subscribeArrowDesktop} height={16} src={ArrowIcon} width={16} />
                    <Image alt="" aria-hidden="true" className={styles.subscribeArrowMobile} height={16} src={ArrowIconBlue} width={16} />
                  </>
                )}
                size="md"
                type="submit"
              >
                {content.newsletterButtonLabel}
              </PrimaryButton>
            </Form>
            {subscriptionMessage ? <p aria-live="polite" className={styles.subscribeMessage}>{subscriptionMessage}</p> : null}
          </div>
        </div>

        <div aria-hidden="true" className={`${styles.divider} ${styles.dividerAfterTop}`} />

        <div className={styles.columns}>
          {content.columns.map((column, columnIndex) => (
            <div className={styles.column} key={`${columnIndex}-${column.sections[0]?.title ?? "footer-column"}`}>
              {column.sections.map((section) => (
                <section className={styles.section} key={section.title}>
                  <h3 data-footer-section={section.title}>{section.title}</h3>
                  <div className={styles.sectionContent} data-footer-section={section.title}>
                    {section.links?.length ? (
                      <div className={styles.textLinks}>
                        {section.links.map((link) => <FooterTextLink key={link.label} {...link} />)}
                      </div>
                    ) : null}
                    {section.socialLinks?.length ? (
                      <div aria-label={section.title} className={styles.socialLinks}>
                        {section.socialLinks.map(({ href, hoverIcon, icon, label }) => {
                          const socialIcon = (
                            <span className={styles.socialIcon}>
                              <Image alt="" aria-hidden="true" className={styles.socialIconDefault} height={32} src={icon} width={32} />
                              {hoverIcon ? (
                                <Image alt="" aria-hidden="true" className={styles.socialIconHover} height={32} src={hoverIcon} width={32} />
                              ) : null}
                            </span>
                          );
                          return href ? (
                            <a aria-label={label} className={styles.socialLink} href={href} key={label}>
                              {socialIcon}
                            </a>
                          ) : (
                            <span aria-label={label} className={styles.socialLink} key={label} role="img">
                              {socialIcon}
                            </span>
                          );
                        })}
                      </div>
                    ) : null}
                    {section.text ? <p className={styles.sectionText}>{section.text}</p> : null}
                  </div>
                </section>
              ))}
            </div>
          ))}
        </div>

        <div aria-hidden="true" className={`${styles.divider} ${styles.dividerAfterColumns}`} />

        <div className={styles.bottom}>
          <span>{content.copyright}</span>
          <nav aria-label="Legal information" className={styles.legalLinks}>
            {content.legalLinks.map((link) => <FooterTextLink key={link.label} {...link} />)}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export { defaultSiteFooterContent };
export type { SiteFooterContent, SiteFooterProps } from "./types";
