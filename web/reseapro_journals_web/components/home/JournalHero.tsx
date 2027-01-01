"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { LinkButton, PrimaryButton } from "@/assets/buttons";
import ArrowUpRightWhite from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import { Card } from "@/assets/cards";
import { Form } from "@/assets/forms";
import { InputField, SelectField } from "@/assets/textbox";
import styles from "./journal-hero.module.css";

const subjectOptions = [
  { value: "publishing", label: "Publishing Inquiry" },
  { value: "editorial", label: "Editorial Inquiry" },
  { value: "other", label: "Other" },
];

function FormField({
  children,
  htmlFor,
  label,
}: {
  children: ReactNode;
  htmlFor: string;
  label: string;
}) {
  return (
    <div className="journal-hero-field">
      <label className="journal-hero-fieldLabel" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function JournalHero() {
  const [manuscriptName, setManuscriptName] = useState("");

  function keepFormOnPage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section id="manuscript-submission" className="journal-hero" aria-labelledby="journal-hero-title">
      <div className="journal-hero-inner">
        <div className="journal-hero-copy">
          <div className="journal-hero-badge">
            <Image src="/hero/open-access.svg" width={13} height={22} alt="" />
            <span>Open Access / Peer-Reviewed</span>
          </div>
          <div className="journal-hero-copyText">
            <h1 id="journal-hero-title">Submit to Peer-Reviewed Open Access Journals</h1>
            <p>
              Publish your research in peer-reviewed open-access journals with fast review, DOI
              assignment, and Google Scholar indexing. At Reseapro, we ensure global visibility
              and ethical publishing across disciplines. Advance knowledge. Amplify impact.
            </p>
          </div>
          <LinkButton
            arrowAnimation
            className="journal-hero-findButton"
            endIcon={<Image src={ArrowUpRightWhite} width={20} height={20} alt="" />}
            href="/journals"
            size="lg"
          >
            Find a Journal
          </LinkButton>
        </div>

        <Card
          as="section"
          className="ui-card-formCard journal-hero-formCard"
          padding="none"
          radius="lg"
          variant="plain"
        >
          <header className="ui-card-formCardHeader">
            <h2>Get your paper publish today!</h2>
            <p>Please fill out the form below and our team will get back to you shortly.</p>
          </header>
          <div className="ui-card-formCardContent">
            <Form className="journal-hero-form" onSubmit={keepFormOnPage}>
              <div className="journal-hero-formRows">
                <div className="journal-hero-fieldRow">
                  <FormField htmlFor="hero-full-name" label="Your Name">
                    <InputField
                      className="input-field"
                      controlClassName={`input-field__control ${styles.textControl}`}
                      id="hero-full-name"
                      name="fullName"
                      placeholder="Enter full name"
                    />
                  </FormField>
                  <FormField htmlFor="hero-affiliation" label="Affiliation">
                    <InputField
                      className="input-field"
                      controlClassName={`input-field__control ${styles.textControl}`}
                      id="hero-affiliation"
                      name="affiliation"
                      placeholder="Enter"
                    />
                  </FormField>
                </div>

                <div className="journal-hero-fieldRow">
                  <FormField htmlFor="hero-email" label="Email">
                    <InputField
                      className="input-field"
                      controlClassName={`input-field__control ${styles.textControl}`}
                      id="hero-email"
                      name="email"
                      placeholder="Enter"
                      type="email"
                    />
                  </FormField>
                  <FormField htmlFor="hero-phone" label="Phone Number">
                    <InputField
                      className="input-field"
                      controlClassName={`input-field__control ${styles.textControl}`}
                      id="hero-phone"
                      name="phone"
                      placeholder="111-222-3333"
                      type="tel"
                    />
                  </FormField>
                </div>

                <div className="journal-hero-field">
                  <label className="journal-hero-fieldLabel" htmlFor="hero-subject">
                    Subject
                  </label>
                  <SelectField
                    aria-label="Subject"
                    className={`journal-hero-select ${styles.subjectField}`}
                    controlClassName={`journal-hero-selectControl ${styles.subjectControl}`}
                    defaultValue=""
                    id="hero-subject"
                    label=""
                    name="subject"
                    options={subjectOptions}
                    placeholder="Select"
                  />
                </div>

                <FormField htmlFor="hero-manuscript-file" label="Manuscript File">
                  <InputField
                    accept=".pdf,.doc,.docx"
                    aria-describedby="hero-manuscript-hint"
                    className={`input-field ${styles.manuscriptField}`}
                    controlClassName={`input-field__control ${styles.manuscriptControl}`}
                    endAdornment={
                      <>
                        <span className={styles.manuscriptPlaceholder} id="hero-manuscript-hint">
                          {manuscriptName || "Choose a file or drag & drop it here."}
                        </span>
                        <Image
                          className={styles.manuscriptUploadIcon}
                          src="/hero/upload.svg"
                          width={20}
                          height={20}
                          alt=""
                        />
                      </>
                    }
                    id="hero-manuscript-file"
                    name="manuscript"
                    onChange={(event) => setManuscriptName(event.currentTarget.files?.[0]?.name ?? "")}
                    type="file"
                  />
                </FormField>
              </div>

              <PrimaryButton
                className="button button--manuscript-blue button--manuscript journal-hero-submit"
                leftIcon={null}
                rightIcon={<Image src={ArrowUpRightWhite} width={20} height={20} alt="" />}
                type="submit"
              >
                Submit
              </PrimaryButton>
            </Form>
          </div>
        </Card>
      </div>
    </section>
  );
}
