import Link from "next/link";
import type { ReactNode } from "react";
import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import EmptyState, { type EmptyStateProps } from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import JournalRichContent from "./JournalRichContent";
import styles from "./journal-detail.module.css";

export default function JournalContentPage({
  journal,
  title,
  showTitle = true,
  activeId,
  content = "",
  sections,
  contentNode,
  underTitleText,
  underTitleHref,
  contentHeading,
  titleVariant,
  variant,
  hideForm = false,
  orderedLists = false,
  emptyState,
}: {
  journal: Journal;
  title: string;
  showTitle?: boolean;
  activeId: string;
  content?: string;
  sections?: Array<{ title: string; content: string; items?: string[]; normalTitle?: boolean; isHtml?: boolean }>;
  contentNode?: ReactNode;
  underTitleText?: string;
  underTitleHref?: string;
  contentHeading?: string;
  titleVariant?: "worldBank";
  variant?: "archive" | "inpress";
  hideForm?: boolean;
  orderedLists?: boolean;
  emptyState?: EmptyStateProps;
}) {
  const journalHomeHref = `/journals/${encodeURIComponent(journal.id)}`;

  return (
    <>
      <JournalPageLayout
        journal={journal}
        section={title}
        sidebar={hideForm ? null : undefined}
        variant={variant === "archive" ? "archive" : undefined}
      >
        <section className={`${styles.aboutSection} ${titleVariant === "worldBank" ? styles.worldBankSection : ""}`} id={activeId}>
          {showTitle ? <h1 className={`${styles.sectionTitle} ${styles.editorialTitle} ${titleVariant === "worldBank" ? styles.worldBankTitle : ""}`}>{title}</h1> : null}
          {underTitleText ? underTitleHref
            ? <Link className={styles.formattingGuidelinesText} href={underTitleHref}>{underTitleText}</Link>
            : <p className={styles.formattingGuidelinesText}>{underTitleText}</p>
            : null}
          {contentHeading ? <h2 className={styles.authorGuidelinesContentHeading}>{contentHeading}</h2> : null}
          {contentNode ? <section className={styles.policySection}>{contentNode}</section> : sections?.length ? sections.filter((section, index, all) => all.findIndex((candidate) => candidate.title === section.title && candidate.content === section.content && candidate.items?.join("|") === section.items?.join("|")) === index).map((section, sectionIndex) => <section className={styles.policySection} key={`${section.title || "section"}-${sectionIndex}`}>
            {section.title && !(sectionIndex === 0 && section.title.trim().toLocaleLowerCase() === title.trim().toLocaleLowerCase()) ? <h2 className={section.normalTitle ? styles.policyNormalTitle : ""}>{section.title}</h2> : null}
            {section.isHtml ? <JournalRichContent className={styles.aboutCopy} html={section.content} title={sectionIndex === 0 ? title : undefined} /> : <p>{section.content}</p>}
            {section.items?.length ? (orderedLists ? <ol className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ol> : <ul className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ul>) : null}
          </section>) : content.trim() ? <section className={styles.policySection}><p>{content}</p></section> : <EmptyState href={journalHomeHref} {...emptyState} />}
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel
        slug={journal.id}
        endpoint={variant === "archive" ? "archive" : variant === "inpress" ? "inpress" : "detail"}
        label={variant === "archive" ? "archive data" : variant === "inpress" ? "article in press data" : `${title} source data`}
        focusKey={variant === "archive" ? undefined : activeId === "aim-and-scope" ? "aim_and_scope" : activeId === "publication-policies" ? "policies" : activeId === "author-instruction" ? "author_instructions" : undefined}
      />
    </>
  );
}
