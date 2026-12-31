"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Form } from "@/assets/forms";
import PrimaryButton from "@/assets/buttons/primary-button";
import Card from "@/assets/cards/Card";
import InputField from "@/assets/textbox/InputField";
import PhoneInput, { type Country } from "@/components/auth/PhoneInput";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import styles from "./journal-detail.module.css";

export default function AuthorInformationForm() {
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<Country | null>(null);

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
      <div className={styles.authorHeading}>
        <h2 className={styles.authorTitle} id="author-information-title">Unlock Your Research Potential</h2>
        <p className={styles.authorSubtitle}>
          Find the right journal for your work and share your findings with the research community.
        </p>
      </div>
      <Form className={styles.authorForm} onSubmit={handleSubmit}>
        <div className={styles.authorFields}>
          <InputField
            autoComplete="name"
            inputSize="md"
            label="Name"
            name="fullName"
            placeholder="Enter your full name"
            required
          />
          <InputField
            autoComplete="email"
            inputSize="md"
            label="Email"
            name="email"
            placeholder="Enter your email"
            required
            type="email"
          />
          <PhoneInput
            country={phoneCountry}
            id="journal-phone"
            label="Phone Number"
            onChange={(value, country) => {
              setPhone(value);
              setPhoneCountry(country);
            }}
            showRequiredIndicator={false}
            value={phone}
          />
          <InputField
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className={styles.authorUploadField}
            controlClassName={styles.authorUploadControl}
            label="Upload Article"
            name="article"
            required
            type="file"
          />
        </div>
        <PrimaryButton
          className={styles.authorSubmit}
          leftIcon={null}
          rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
          size="md"
          style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
          type="submit"
        >
          Submit
        </PrimaryButton>
        {message && <p aria-live="polite" className={styles.formMessage}>{message}</p>}
      </Form>
    </Card>
  );
}

