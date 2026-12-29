"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import PrimaryButton from "@/assets/buttons/primary-button";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import BackArrowIcon from "@/assets/icons/button-icon/arrow-left.svg";
import { DesignCheckbox } from "@/assets/inputs/choice/ChoiceBox";
import DesignSelect from "@/assets/inputs/select/DesignSelect";
import { InputField, PasswordField } from "@/assets/textbox";
import { APP_ID, APP_UUID, COMPANY_ID, ROLE_ID } from "@/lib/auth/config";
import { required, validateEmail, validatePassword, type AuthFieldErrors } from "@/lib/auth/validation";
import PhoneInput from "./PhoneInput";
import OtpInput from "./OtpInput";
import styles from "./auth.module.css";

type Mode = "login" | "signup" | "forgot" | "verify" | "reset";
type Country = { iso2: string; name: string; dialCode: string; flag?: string };

const copy: Record<Mode, { title: string; subtitle: string; button: string }> = {
  login: { title: "Welcome back", subtitle: "Sign in to your Reseapro Journals account.", button: "Sign In" },
  signup: { title: "Welcome to Reseapro Journals", subtitle: "Let’s get to know you to set up your account.", button: "Register" },
  forgot: { title: "Forgot password", subtitle: "Don’t worry, happens to all of us. Enter your email below to recover your password.", button: "Submit" },
  verify: { title: "Verify code", subtitle: "An authentication code has been sent to your email.", button: "Verify" },
  reset: { title: "Reset password", subtitle: "Your previous password has been reset. Please set a new password for your account.", button: "Set Password" },
};

function Field({ label, value, onChange, placeholder, autoComplete, type = "text", error }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; autoComplete?: string; type?: string; error?: string }) {
  return <InputField label={`${label} *`} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} autoComplete={autoComplete} required status={error ? "error" : "default"} statusMessage={error} />;
}

async function postAuth(path: string, payload: unknown) {
  const response = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify(payload) });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.message || data?.error || "Something went wrong. Please try again.");
  return data;
}

export default function AuthFlow({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [salutation, setSalutation] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<Country | null>(null);
  const [otp, setOtp] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const content = copy[mode];
  const passwordRules = useMemo(() => [password.length >= 8, /[A-Z]/.test(password), /[a-z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)], [password]);

  function validateForm() {
    const errors: AuthFieldErrors = {};
    if (mode === "login" || mode === "forgot") errors.email = validateEmail(email);
    if (mode === "login") errors.password = required(password, "Password");
    if (mode === "signup") {
      errors.name = required(name, "Name");
      errors.email = validateEmail(email);
      errors.password = validatePassword(password);
      errors.confirmPassword = required(confirmPassword, "Confirm password") || (password !== confirmPassword ? "Passwords do not match." : "");
      errors.phone = required(phone, "Phone number");
      errors.salutation = required(salutation, "Salutation");
      errors.agree = agree ? "" : "Please accept the Privacy Policy and Terms & Conditions.";
    }
    if (mode === "verify") errors.otp = otp.length === 6 ? "" : "Enter the 6-digit verification code.";
    if (mode === "reset") {
      errors.password = validatePassword(password);
      errors.confirmPassword = required(confirmPassword, "Confirm password") || (password !== confirmPassword ? "Passwords do not match." : "");
    }
    const cleanErrors = Object.fromEntries(Object.entries(errors).filter(([, value]) => value)) as AuthFieldErrors;
    setFieldErrors(cleanErrors);
    return Object.keys(cleanErrors).length === 0;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!validateForm()) return;
    setBusy(true);
    try {
      if (mode === "login") {
        await postAuth("/api/auth/login", { email: email.trim(), password });
        window.dispatchEvent(new Event("reseapro-auth-changed"));
        router.replace("/");
      } else if (mode === "signup") {
        const parts = name.trim().split(/\s+/);
        await postAuth("/api/auth/register", { app_uuid: APP_UUID, company_id: COMPANY_ID, app_id: APP_ID, role_id: ROLE_ID, email: email.trim(), password, salutation, full_name: name.trim(), first_name: parts[0] ?? "", middle_name: "", last_name: parts.slice(1).join(" "), country: country?.name ?? "", country_code: country?.dialCode ?? "", mobile_number_primary: phone.replace(/\D/g, "").slice(0, 10), email_address_personal: email.trim(), email_address_official: email.trim(), created_by: "self", documents: [], socials: [] });
        setNotice("Your account has been created. Please sign in to continue.");
        router.push("/login");
      } else if (mode === "forgot") {
        const data = await postAuth("/api/auth/forgot-password", {
          app_uuid: APP_UUID,
          email: email.trim().toLowerCase(),
        });
        const token = data?.data?.token ?? data?.token;
        if (token) localStorage.setItem("reset_token", token);
        localStorage.setItem("reset_email", email.trim());
        router.push("/verify-passcode");
      } else if (mode === "verify") {
        const token = localStorage.getItem("reset_token");
        if (!token) throw new Error("Your reset session has expired. Please request a new code.");
        await postAuth("/api/auth/verify-otp", { token, otp: otp.trim() });
        localStorage.setItem("reset_otp", otp.trim());
        router.push("/set-new-password");
      } else {
        const token = localStorage.getItem("reset_token");
        if (!token) throw new Error("Your reset session has expired. Please request a new code.");
        await postAuth("/api/auth/reset-password", { token, newPassword: password });
        localStorage.removeItem("reset_token");
        localStorage.removeItem("reset_otp");
        localStorage.removeItem("reset_email");
        router.push("/login");
      }
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  const backHref = mode === "login" ? "/" : mode === "signup" ? "/login" : mode === "forgot" ? "/login" : mode === "verify" ? "/forgot-password" : "/login";
  const backLabel = mode === "signup" ? "Sign in" : "Sign In";

  return <main className={styles.authPage}><section className={`${styles.authCard} ${mode === "signup" ? styles.signupCard : ""}`}>
    {mode !== "login" && <Link href={backHref} className={styles.backLink} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Image src={BackArrowIcon} alt="" width={24} height={24} />Back to {backLabel}</Link>}
    <div className={styles.headerGroup}>
      <h1>{content.title}</h1>
      <p className={styles.subtitle}>{content.subtitle}</p>
    </div>
    <form className={styles.authForm} onSubmit={submit} noValidate>
      <div className={styles.authFields}>
        {mode === "login" && <><Field label="Email" type="email" value={email} onChange={setEmail} placeholder="Enter your email" autoComplete="email" error={fieldErrors.email} /><PasswordField label="Password *" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" required status={fieldErrors.password ? "error" : "default"} statusMessage={fieldErrors.password} /><div className={styles.formLinks}><Link href="/signup">Don’t have an account? Register</Link><Link href="/forgot-password">Forgot Password</Link></div></>}
        {mode === "signup" && <><div className={styles.twoColumns}><div><DesignSelect id="salutation" label="Salutation *" value={salutation} onChange={(value) => setSalutation(value)} status={fieldErrors.salutation ? "error" : "default"} statusMessage={fieldErrors.salutation}><option value="">Select</option><option>Mr</option><option>Ms</option><option>Dr</option><option>Prof</option></DesignSelect></div><Field label="Name" value={name} onChange={setName} placeholder="Enter your full name" autoComplete="name" error={fieldErrors.name} /></div><PhoneInput value={phone} country={country} onChange={(value, selected) => { setPhone(value); setCountry(selected); }} error={fieldErrors.phone} /><Field label="Email" type="email" value={email} onChange={setEmail} placeholder="Enter your email" autoComplete="email" error={fieldErrors.email} /><PasswordField label="Password *" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="new-password" required status={fieldErrors.password ? "error" : "default"} statusMessage={fieldErrors.password} /><PasswordField label="Confirm your password *" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your password" autoComplete="new-password" required status={fieldErrors.confirmPassword ? "error" : "default"} statusMessage={fieldErrors.confirmPassword} /><div className={styles.consentField}><DesignCheckbox checked={agree} onChange={(event) => setAgree(event.target.checked)} label={<>I have read & agree to <Link href="/">Privacy Policy</Link> & <Link href="/">Terms & Conditions</Link>.</>} />{fieldErrors.agree && <p className={styles.error}>{fieldErrors.agree}</p>}</div></>}
        {mode === "forgot" && <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="Enter your email" autoComplete="email" error={fieldErrors.email} />}
        {mode === "verify" && <><OtpInput value={otp} onChange={setOtp} error={fieldErrors.otp} /><p className={styles.resend}>Didn’t receive a code? <button type="button" onClick={() => setNotice("A new code has been requested.")}>Resend</button></p></>}
        {mode === "reset" && <><PasswordField label="New Password *" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="new-password" required status={fieldErrors.password ? "error" : "default"} statusMessage={fieldErrors.password} /><div className={styles.strength}><span style={{ width: `${passwordRules.filter(Boolean).length * 20}%` }} /></div><PasswordField label="Confirm your password *" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your password" autoComplete="new-password" required status={fieldErrors.confirmPassword ? "error" : "default"} statusMessage={fieldErrors.confirmPassword} /></>}
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {notice && <p className={styles.notice} role="status">{notice}</p>}
      <PrimaryButton className={styles.authButton} type="submit" disabled={busy} loading={busy} leftIcon={null} rightIcon={<Image src={ArrowIcon} alt="" width={16} height={16} />}>{busy ? "Please wait…" : content.button}</PrimaryButton>
    </form>
  </section></main>;
}
