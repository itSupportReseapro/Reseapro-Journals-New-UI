import FacebookIcon from "@/assets/icons/social-icon/facebook.svg";
import FacebookHoverIcon from "@/assets/icons/social-icon/facebook-hover.svg";
import InstagramIcon from "@/assets/icons/social-icon/instagram.svg";
import InstagramHoverIcon from "@/assets/icons/social-icon/instagram-hover.svg";
import LinkedInIcon from "@/assets/icons/social-icon/linkedin.svg";
import LinkedInHoverIcon from "@/assets/icons/social-icon/linkedin-hover.svg";
import XIcon from "@/assets/icons/social-icon/x.svg";
import XHoverIcon from "@/assets/icons/social-icon/x-hover.svg";
import type { SiteFooterContent } from "./types";

export const defaultSiteFooterContent: SiteFooterContent = {
  brandDescription:
    "Reseapro Journals supports global researchers by publishing peer-reviewed open-\naccess journals with rigorous and impartial peer-review research, DOI assignment, and\nwide research sharing across academic disciplines.",
  newsletterTitle: "Get the latest information",
  newsletterPlaceholder: "Enter your email address",
  newsletterButtonLabel: "Subscribe Now",
  columns: [
    {
      sections: [
        {
          title: "Further Information",
          links: [
            { label: "Peer Review Policy" },
            { label: "Registration" },
            { label: "Contact Reseapro Journals" },
          ],
        },
      ],
    },
    {
      sections: [
        {
          title: "Roles and Responsibility",
          links: [
            { label: "For Author" },
            { label: "For Reviewer" },
            { label: "For Editor" },
          ],
        },
      ],
    },
    {
      sections: [
        {
          title: "E-mail",
          links: [{ label: "support@reseaprojournals.com", href: "mailto:support@reseaprojournals.com" }],
        },
        {
          title: "Contact",
          links: [{ label: "+1 (646) 993-8590", href: "tel:+16469938590" }],
        },
      ],
    },
    {
      sections: [
        {
          title: "Follow Us",
          socialLinks: [
            { label: "LinkedIn", icon: LinkedInIcon, hoverIcon: LinkedInHoverIcon },
            { label: "Facebook", icon: FacebookIcon, hoverIcon: FacebookHoverIcon },
            { label: "Instagram", icon: InstagramIcon, hoverIcon: InstagramHoverIcon },
            { label: "X", icon: XIcon, hoverIcon: XHoverIcon },
          ],
        },
        {
          title: "Office Address",
          text: `Unit No - DCB-401, 4th Floor, DLF Cyber City,
Chandaka Industrial Estate, Patia,
Bhubaneswar - 751024, Odisha, India`,
        },
      ],
    },
  ],
  copyright: "Copyright © 2026 - www.reseaprojournals.com. All rights reserved.",
  legalLinks: [
    { label: "Privacy Policy" },
    { label: "Terms & Conditions" },
  ],
};
