"use client";

import { useState } from "react";
import Image from "next/image";
import Card from "@/assets/cards/Card";
import TertiaryButton from "@/assets/buttons/tertiary-button";
import EmailIcon from "@/assets/icons/journal-icon/email.svg";
import ArrowDropIcon from "@/assets/icons/button-icon/arrow-drop-icon.svg";
import SearchIcon from "@/assets/icons/journal-icon/search.svg";
import InputField from "@/assets/textbox/InputField";
import type { EditorialProfile, Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import EmptyState from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export function EditorialProfileCard({ profile }: { profile: EditorialProfile }) {
  const [expanded, setExpanded] = useState(true);
  return <Card as="article" className={`${styles.editorProfileCard} ${expanded ? styles.editorProfileCardExpanded : styles.editorProfileCardCollapsed}`} padding="md" radius="md" variant="outlined">
    <div className={styles.editorProfileContent}><div className={styles.editorAvatar} aria-hidden="true"><span>RM</span></div><div className={styles.editorProfileDetails}>
      <div className={styles.editorProfileHeader}><div className={styles.editorIdentity}><h2>{profile.name}</h2><p className={styles.editorSubtitle}>{profile.designation}</p>{profile.email && <a href={`mailto:${profile.email}`}><Image alt="" aria-hidden="true" height={16} src={EmailIcon} width={16} /><span className={styles.editorContactLabel}>E-mail :</span><span className={styles.editorContactValue}>{profile.email}</span></a>}</div></div>
    </div></div>
    {expanded && profile.biography && <div className={styles.editorBiography}><p>{profile.biography}</p></div>}
    <TertiaryButton className={styles.editorToggle} onClick={() => setExpanded((value) => !value)} rightIcon={<Image alt="" aria-hidden="true" className={styles.editorToggleIcon} height={5} src={ArrowDropIcon} width={10} />}>{expanded ? "View Less" : "View biography"}</TertiaryButton>
  </Card>;
}

export default function EditorialInChiefPage({ journal }: { journal: Journal }) {
  const [searchTerm, setSearchTerm] = useState("");
  const profiles = journal.editorialInChief ?? [];
  const filteredProfiles = profiles.filter((profile) =>
    `${profile.name} ${profile.designation} ${profile.email ?? ""} ${profile.biography ?? ""}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <>
      <JournalPageLayout journal={journal} section="Editorial in Chief">
        <section className={styles.aboutSection} id="editorial-in-chief">
          <div className={styles.editorialSectionHeader}>
            <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>Editor-in-Chief</h1>
            <div className={styles.editorialSearchWrap}>
              <InputField
                aria-label="Search editorial board"
                className={styles.editorialSearch}
                controlClassName={styles.editorialSearchControl}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search here..."
                type="search"
                value={searchTerm}
              />
              <Image alt="" aria-hidden="true" className={styles.editorialSearchIcon} height={12} src={SearchIcon} width={12} />
            </div>
          </div>
          <div className={styles.editorProfileList}>{filteredProfiles.length ? filteredProfiles.map((profile) => <EditorialProfileCard key={profile.id} profile={profile} />) : (
            <EmptyState
              title="Editorial in Chief is not available yet."
              description="This journal hasn’t added its editor-in-chief information yet. Explore the journal home for more information."
              href={`/journals/${encodeURIComponent(journal.id)}`}
              buttonLabel="Go to journal"
            />
          )}</div>
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel slug={journal.id} label="Editorial in Chief source data" focusKey="editorial_in_chief" />
    </>
  );
}
