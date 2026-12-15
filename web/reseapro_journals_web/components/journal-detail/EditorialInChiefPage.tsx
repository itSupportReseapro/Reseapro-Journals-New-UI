"use client";

import { useState } from "react";
import Image from "next/image";
import Card from "@/assets/cards/Card";
import TertiaryButton from "@/assets/buttons/tertiary-button";
import EmailIcon from "@/assets/icons/journal-icon/email.svg";
import ArrowUpIcon from "@/assets/icons/button-icon/arrow-1.svg";
import type { EditorialProfile, Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

const fallbackProfile: EditorialProfile = { id: "editorial-in-chief-1", name: "Dr. R.K. Mathukia", designation: "Retd. Professor & Head, Department of Agronomy, College of Agriculture, Junagadh Agricultural University, Junagadh, Gujarat", email: "rkmathukia@gmail.com", biography: "Dr. R. K. Mathukia is a retired Professor and Head of Agronomy with 33 years of professional experience spanning teaching, research, extension, and academic administration. He holds a Ph.D. in Agronomy from Junagadh Agricultural University (JAU), along with M.Sc. degrees in Agriculture. His academic and research contributions include 162 journal publications, 47 books/book chapters, 129 research reports, and participation in 24 externally funded research projects. He has guided 22 M.Sc. and 11 Ph.D. students and contributed extensively to agricultural extension through popular articles, training, and the Sardar Patel Award for Extension. He has also served in several academic and administrative positions at JAU and contributed as an editorial board member and reviewer for numerous journals." };

export function EditorialProfileCard({ profile }: { profile: EditorialProfile }) {
  const [expanded, setExpanded] = useState(true);
  return <Card as="article" className={`${styles.editorProfileCard} ${expanded ? styles.editorProfileCardExpanded : styles.editorProfileCardCollapsed}`} padding="md" radius="md" variant="outlined">
    <div className={styles.editorProfileContent}><div className={styles.editorAvatar} aria-hidden="true">RM</div><div className={styles.editorProfileDetails}>
      <div className={styles.editorProfileHeader}><div className={styles.editorIdentity}><h2>{profile.name}</h2><p className={styles.editorSubtitle}>{profile.designation}</p>{profile.email && <a href={`mailto:${profile.email}`}><Image alt="" aria-hidden="true" height={24} src={EmailIcon} width={24} /><span className={styles.editorContactLabel}>E-mail :</span><span className={styles.editorContactValue}>{profile.email}</span></a>}</div></div>
      {expanded && profile.biography && <div className={styles.editorBiography}><h3>Biography</h3><p>{profile.biography}</p></div>}
    </div></div>
    <TertiaryButton className={styles.editorToggle} onClick={() => setExpanded((value) => !value)} rightIcon={<Image alt="" aria-hidden="true" height={20} src={ArrowUpIcon} width={20} />}>{expanded ? "View Less" : "View Biography"}</TertiaryButton>
  </Card>;
}

export default function EditorialInChiefPage({ journal }: { journal: Journal }) {
  const profiles = journal.editorialInChief?.length ? journal.editorialInChief : [fallbackProfile];

  return (
    <>
      <main className={styles.page}>
        <JournalNavigation activeId="editorial-panel" items={journal.navigation} journalId={journal.id} topBar />
        <JournalHero breadcrumbSection="Editorial in Chief" journal={journal} />
        <div className={styles.container}>
          <div className={styles.sectionFormGrid}>
            <section className={styles.aboutSection} id="editorial-in-chief">
              <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>Editorial in Chief</h1>
              <p className={styles.editorIntro}>Our editorial board comprises distinguished experts committed to upholding the highest standards of peer-reviewed research.</p>
              <div className={styles.editorProfileList}>{profiles.map((profile) => <EditorialProfileCard key={profile.id} profile={profile} />)}</div>
            </section>
            <AuthorInformationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
