import Link from "next/link";
import type { ReactNode } from "react";
import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalContentPage({
  journal,
  title,
  activeId,
  content = "This information will be supplied by the journal API.",
  sections,
  underTitleText,
  underTitleHref,
  contentHeading,
  orderedLists = false,
  contentNode,
}: {
  journal: Journal;
  title: string;
  activeId: string;
  content?: string;
  sections?: Array<{ title: string; content: string; items?: string[]; normalTitle?: boolean; isHtml?: boolean }>;
  underTitleText?: string;
  underTitleHref?: string;
  contentHeading?: string;
  orderedLists?: boolean;
  contentNode?: ReactNode;
}) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}><JournalBreadcrumbs journalId={journal.id} section={title} title={journal.title} /></div>
        <JournalHero journal={journal} />
        <JournalNavigation activeId={activeId} items={journal.navigation} journalId={journal.id} />
        <div className={styles.container}>
          <section className={styles.aboutSection} id={activeId}>
            <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>{title}</h1>
            {underTitleText ? underTitleHref
              ? <Link className={styles.formattingGuidelinesText} href={underTitleHref}>{underTitleText}</Link>
              : <p className={styles.formattingGuidelinesText}>{underTitleText}</p>
              : null}
            {contentHeading ? <h2 className={styles.authorGuidelinesContentHeading}>{contentHeading}</h2> : null}
            {sections?.length ? sections.filter((section, index, all) => all.findIndex((candidate) => candidate.title === section.title && candidate.content === section.content && candidate.items?.join("|") === section.items?.join("|")) === index).map((section, sectionIndex) => <section className={styles.policySection} key={`${section.title || "section"}-${sectionIndex}`}>
              {section.title ? <h2 className={section.normalTitle ? styles.policyNormalTitle : ""}>{section.title}</h2> : null}
              {section.isHtml ? <div className={`${styles.policyHtml} ${styles.richHtml}`} dangerouslySetInnerHTML={{ __html: section.content }} /> : <p>{section.content}</p>}
              {section.items?.length ? (orderedLists ? <ol className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ol> : <ul className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ul>) : null}
            </section>) : contentNode ? <section className={styles.policySection}>{contentNode}</section> : content.trim() ? <section className={styles.policySection}><p>{content}</p></section> : null}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
