"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import PrimaryButton from "@/assets/buttons/primary-button";
import Card from "@/assets/cards/Card";
import InputField from "@/assets/textbox/InputField";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import styles from "./journal-detail.module.css";

export default function AuthorInformationForm({
  description,
}: {
  description?: string;
}) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Form submission will be available when the submission service is connected.");
  }

  return (
    <Card
      as="section"
      aria-labelledby="author-information-title"
      className={styles.authorCard}
      padding="none"
      radius="lg"
      variant="outlined"
    >
      <h2 className={styles.authorTitle} id="author-information-title">Author Information</h2>
      <p className={styles.authorDescription}>
        {description || "Tell us about yourself so our editorial team can contact you regarding your submission."}
      </p>
      <form className={styles.authorForm} onSubmit={handleSubmit}>
        <InputField
          autoComplete="name"
          inputSize="md"
          label="Full Name *"
          name="fullName"
          placeholder="Enter your full name"
          required
        />
        <InputField
          autoComplete="email"
          inputSize="md"
          label="Email Address *"
          name="email"
          placeholder="Enter your e-mail address"
          required
          type="email"
        />
        <InputField
          autoComplete="tel"
          inputSize="md"
          label="Phone Number *"
          name="phone"
          placeholder="111-222-3333"
          required
          type="tel"
        />
        <PrimaryButton
          className={styles.authorSubmit}
          leftIcon={null}
          rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
          size="md"
          style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
          type="submit"
        >
          Submit Now
        </PrimaryButton>
        {message && <p aria-live="polite" className={styles.formMessage}>{message}</p>}
      </form>
    </Card>
  );
}

