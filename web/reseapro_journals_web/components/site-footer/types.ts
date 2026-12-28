import type { StaticImageData } from "next/image";

export type SiteFooterLink = {
  label: string;
  href?: string;
};

export type SiteFooterSocialLink = SiteFooterLink & {
  icon: StaticImageData | string;
  hoverIcon?: StaticImageData | string;
};

export type SiteFooterSection = {
  title: string;
  links?: SiteFooterLink[];
  text?: string;
  socialLinks?: SiteFooterSocialLink[];
};

export type SiteFooterColumn = {
  sections: SiteFooterSection[];
};

export type SiteFooterContent = {
  brandDescription: string;
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterButtonLabel: string;
  columns: SiteFooterColumn[];
  copyright: string;
  legalLinks: SiteFooterLink[];
};

export type SiteFooterProps = {
  content?: SiteFooterContent;
  onSubscribe?: (email: string) => void | Promise<void>;
};
