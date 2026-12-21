"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Header from "@/components/ui/Header";
import styles from "./AuthForm.module.css";

const salutations = ["Mr", "Ms", "Dr", "Prof"];

function Field({ id, label, type = "text", value, onChange, ...props }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        {...props}
      />
    </div>
  );
}

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const [salutation, setSalutation] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(
        isSignup ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          cache: "no-store",
          body: JSON.stringify(isSignup
            ? { salutation, fullName, phone, email, password }
            : { email, password }),
        }
      );

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("The authentication service returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data?.message || "The request could not be completed.");
      }

      if (isSignup) {
        setPassword("");
        setConfirmPassword("");
        setSuccess(
          data?.message || "Registration submitted. Follow any verification instructions to continue."
        );
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      const destination = next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\")
        ? next
        : "/";
      window.location.assign(destination);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "The request could not be completed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <Header
        loginHref={isSignup ? "/login" : "/signup"}
        labels={{
          login: isSignup ? "Log in" : "Create account",
          submit: "Submit Manuscript",
        }}
      />

      <main className={styles.main}>
        <div className={`${styles.layout} ${isSignup ? styles.layoutSignup : ""}`}>
          <section className={styles.story} aria-label="About Reseapro Journals">
            <div className={styles.storyBrand}>
              <Image src="/header/logo-mark.svg" width={34} height={48} alt="" priority />
              <span>RESEAPRO JOURNALS</span>
            </div>
            <p className={styles.eyebrow}>Knowledge, without boundaries.</p>
            <h1>Your research deserves the right home.</h1>
            <p className={styles.storyCopy}>
              Find a journal, share your work, and stay connected to a global research community.
            </p>
            <div className={styles.storyArtwork} aria-hidden="true">
              <span className={styles.artworkGlow} />
              <Image
                src="/cards/journal-cover-desktop.png"
                width={180}
                height={221}
                alt=""
                className={styles.cover}
              />
              <div className={styles.artworkNote}>
                <span>RESEARCH</span>
                <strong>Ideas move knowledge forward.</strong>
              </div>
            </div>
            <div className={styles.storyFooter}>
              <span>For authors</span>
              <span>For editors</span>
              <span>For reviewers</span>
            </div>
          </section>

          <section className={styles.card} aria-labelledby="auth-title">
            <p className={styles.cardEyebrow}>{isSignup ? "Join our community" : "Welcome back"}</p>
            <h2 id="auth-title">{isSignup ? "Create your account" : "Sign in to your account"}</h2>
            <p className={styles.cardIntro}>
              {isSignup
                ? "Create an account to begin your publishing journey."
                : "Access your Reseapro Journals account."}
            </p>

            {success ? (
              <div className={styles.success} role="status" aria-live="polite">
                <span className={styles.successIcon} aria-hidden="true">✓</span>
                <p>{success}</p>
                <Link href="/login" className={styles.primaryLink}>Continue to sign in</Link>
              </div>
            ) : (
              <form className={styles.form} onSubmit={submit}>
                {isSignup && (
                  <>
                    <div className={styles.field}>
                      <label htmlFor="salutation">Salutation</label>
                      <select
                        id="salutation"
                        name="salutation"
                        value={salutation}
                        onChange={(event) => setSalutation(event.target.value)}
                        required
                      >
                        <option value="" disabled>Select</option>
                        {salutations.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </div>
                    <Field
                      id="fullName"
                      label="Full name"
                      autoComplete="name"
                      maxLength={150}
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      required
                    />
                    <Field
                      id="phone"
                      label="Phone number"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      minLength={6}
                      pattern="[+0-9() .-]{6,30}"
                      placeholder="+1 555 123 4567"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      required
                    />
                  </>
                )}

                <Field
                  id="email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />

                <div className={styles.field}>
                  <label htmlFor="password">Password</label>
                  <div className={styles.passwordControl}>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isSignup ? "new-password" : "current-password"}
                      minLength={isSignup ? 8 : undefined}
                      maxLength={128}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {isSignup && (
                  <div className={styles.field}>
                    <label htmlFor="confirmPassword">Confirm password</label>
                    <div className={styles.passwordControl}>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className={styles.passwordToggle}
                        onClick={() => setShowConfirmPassword((visible) => !visible)}
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>
                )}

                {error && <p className={styles.error} role="alert">{error}</p>}

                {isSignup && (
                  <p className={styles.legal}>
                    By creating an account, you agree to our{" "}
                    <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  loading={submitting}
                  disabled={submitting}
                >
                  {submitting
                    ? (isSignup ? "Creating account..." : "Signing in...")
                    : (isSignup ? "Create account" : "Sign in")}
                </Button>
              </form>
            )}

            {!success && (
              <p className={styles.switchMode}>
                {isSignup ? "Already have an account?" : "New to Reseapro Journals?"}{" "}
                <Link href={isSignup ? "/login" : "/signup"}>
                  {isSignup ? "Sign in" : "Create an account"}
                </Link>
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
