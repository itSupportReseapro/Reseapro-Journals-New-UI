"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { JournalCard } from "@/assets/cards";
import { PrimaryButton } from "@/assets/buttons";
import { InputField } from "@/assets/textbox";
import SearchIcon from "@/assets/icons/journal-icon/search.svg";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import styles from "./journals-page.module.css";

const journalTypes = [
  {
    title: "Journal of Agriculture and Livestock Farming",
    cover: "agriculture" as const,
  },
  {
    title: "Journal of Artificial Intelligence and Robotics",
    cover: "robotics" as const,
  },
  {
    title: "Journal of Biochemical Sciences",
    cover: "biochemistry" as const,
  },
  {
    title: "Archives of Bioinformatics and Computational Biology",
    cover: "bioinformatics" as const,
  },
];

const journals = Array.from({ length: 24 }, (_, index) => ({
  ...journalTypes[index % journalTypes.length],
  id: index + 1,
}));

const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

export default function AllJournalsPage() {
  const [query, setQuery] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");

  const filteredJournals = journals.filter((journal) => {
    const searchText = `${journal.title} Life Science Open Access ${journal.cover}`.toLowerCase();
    const matchesQuery = searchText.includes(query.trim().toLowerCase());
    const matchesLetter = activeLetter === "All" || journal.title.toUpperCase().startsWith(activeLetter);
    return matchesQuery && matchesLetter;
  });

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.intro}>
            <h1>Showing {filteredJournals.length} Journals</h1>
            <form className={styles.searchForm} onSubmit={handleSearch} role="search">
              <label className={styles.searchLabel} htmlFor="journal-search">Search Journals :</label>
              <div className={styles.searchControls}>
                <div className={styles.inputWrap}>
                  <InputField
                    aria-label="Search journals"
                    className={styles.searchInput}
                    controlClassName={styles.searchControl}
                    id="journal-search"
                    inputSize="md"
                    name="q"
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search here..."
                    value={query}
                  />
                  <Image alt="" aria-hidden="true" className={styles.searchIcon} height={20} src={SearchIcon} width={20} />
                </div>
                <PrimaryButton
                  className={styles.findButton}
                  leftIcon={null}
                  rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
                  size="lg"
                  style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
                  type="submit"
                >
                  Find Journal
                </PrimaryButton>
              </div>
              <p className={styles.searchHint}>Search by journal name, subject, or keyword...</p>
            </form>

            <nav className={styles.alphabet} aria-label="Filter journals by first letter">
              {alphabet.map((letter) => (
                <button
                  aria-pressed={activeLetter === letter}
                  className={`${styles.letterButton} ${activeLetter === letter ? styles.activeLetter : ""}`}
                  key={letter}
                  onClick={() => setActiveLetter(letter)}
                  type="button"
                >
                  {letter}
                </button>
              ))}
            </nav>
          </header>

          {filteredJournals.length > 0 ? (
            <section aria-label="Journal results" className={styles.journalGrid}>
              {filteredJournals.map((journal) => (
                <JournalCard
                  cover={journal.cover}
                  key={journal.id}
                  title={journal.title}
                  volume="3"
                  issue="1"
                />
              ))}
            </section>
          ) : (
            <p className={styles.emptyState}>No journals match your search.</p>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrandBlock}>
              <p className={styles.footerLogo}>RESEAPRO<br /><span>JOURNALS</span></p>
              <p>Reseapro Journals supports global researchers by publishing peer-reviewed open-access journals with rigorous and impartial peer-review research, DOI assignment, and wide research sharing across academic disciplines.</p>
            </div>
            <div className={styles.subscribe}>
              <h2>Get the latest information</h2>
              <div className={styles.subscribeForm}>
                <InputField aria-label="Your email address" placeholder="Enter your email" inputSize="md" />
                <PrimaryButton
                  className={styles.subscribeButton}
                  leftIcon={null}
                  rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
                  size="md"
                  style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
                >
                  Subscribe Now
                </PrimaryButton>
              </div>
            </div>
          </div>
          <div className={styles.footerLinks}>
            <div><h3>Further Information</h3><a href="#">Peer Review Policy</a><a href="#">Registration</a><a href="#">Contact Reseapro Journal</a></div>
            <div><h3>Roles and Responsibility</h3><a href="#">For Authors</a><a href="#">For Reviewers</a><a href="#">For Editors</a></div>
            <div><h3>E-mail</h3><a href="mailto:Support@reseaprojournals.com">Support@reseaprojournals.com</a><h3>Contact</h3><a href="tel:+16469938590">+1 (646) 993-8590</a></div>
            <div><h3>Follow Us</h3><p>LinkedIn | Facebook | Instagram | X</p><h3>Office Address</h3><p>Unit No - DCB-401, 4th Floor, DLF Cyber City,<br />Chandaka Industrial Estate, Patia,<br />Bhubaneswar - 751024, Odisha, India</p></div>
          </div>
          <div className={styles.footerBottom}><span>Copyright 2026 - www.reseaprojournals.com. All rights reserved.</span><span>Privacy Policy | Terms and Conditions</span></div>
        </div>
      </footer>
    </>
  );
}
