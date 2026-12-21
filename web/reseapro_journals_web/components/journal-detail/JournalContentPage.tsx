import Link from "next/link";
import type { ReactNode } from "react";
import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import JournalRichContent from "./JournalRichContent";
import styles from "./journal-detail.module.css";

export default function JournalContentPage({
  journal,
  title,
  activeId,
  content = "This information will be supplied by the journal API.",
  sections,
  contentNode,
  underTitleText,
  underTitleHref,
  contentHeading,
  titleVariant,
  hideForm = false,
  orderedLists = false,
  contentNode,
}: {
  journal: Journal;
  title: string;
  activeId: string;
  content?: string;
  sections?: Array<{ title: string; content: string; items?: string[]; normalTitle?: boolean; isHtml?: boolean }>;
  contentNode?: ReactNode;
  underTitleText?: string;
  underTitleHref?: string;
  contentHeading?: string;
  titleVariant?: "worldBank";
  hideForm?: boolean;
  orderedLists?: boolean;
  contentNode?: ReactNode;
}) {
  return (
    <>
      <main className={styles.page}>
        <JournalNavigation activeId={activeId} items={journal.navigation} journalId={journal.id} topBar />
        <JournalHero breadcrumbSection={title} journal={journal} />
        <div className={styles.container}>
          <div className={`${styles.sectionFormGrid} ${hideForm ? styles.contentOnlyGrid : ""}`}>
            <section className={`${styles.aboutSection} ${titleVariant === "worldBank" ? styles.worldBankSection : ""}`} id={activeId}>
              <h1 className={`${styles.sectionTitle} ${styles.editorialTitle} ${titleVariant === "worldBank" ? styles.worldBankTitle : ""}`}>{title}</h1>
              {underTitleText ? underTitleHref
                ? <Link className={styles.formattingGuidelinesText} href={underTitleHref}>{underTitleText}</Link>
                : <p className={styles.formattingGuidelinesText}>{underTitleText}</p>
                : null}
              {contentHeading ? <h2 className={styles.authorGuidelinesContentHeading}>{contentHeading}</h2> : null}
<<<<<<< HEAD
              {contentNode ?? (sections?.length ? sections.filter((section, index, all) => all.findIndex((candidate) => candidate.title === section.title && candidate.content === section.content && candidate.items?.join("|") === section.items?.join("|")) === index).map((section, sectionIndex) => <section className={styles.policySection} key={`${section.title || "section"}-${sectionIndex}`}>
=======
              {contentNode ? <section className={styles.policySection}>{contentNode}</section> : sections?.length ? sections.filter((section, index, all) => all.findIndex((candidate) => candidate.title === section.title && candidate.content === section.content && candidate.items?.join("|") === section.items?.join("|")) === index).map((section, sectionIndex) => <section className={styles.policySection} key={`${section.title || "section"}-${sectionIndex}`}>
>>>>>>> 4faa109e21c0187490c47a46aa36208e4b89a0b2
                {section.title && !(sectionIndex === 0 && section.title.trim().toLocaleLowerCase() === title.trim().toLocaleLowerCase()) ? <h2 className={section.normalTitle ? styles.policyNormalTitle : ""}>{section.title}</h2> : null}
                {section.isHtml ? <JournalRichContent className={styles.aboutCopy} html={section.content} title={sectionIndex === 0 ? title : undefined} /> : <p>{section.content}</p>}
                {section.items?.length ? (orderedLists ? <ol className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ol> : <ul className={styles.policyList}>{section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{item}</li>)}</ul>) : null}
              </section>) : content.trim() ? <section className={styles.policySection}><p>{content}</p></section> : null)}
            </section>
            {hideForm ? null : <AuthorInformationForm />}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
