"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { LOCATION_BASE } from "@/lib/auth/config";
import DropdownIcon from "@/assets/icons/textbox-icon/dropdown.svg";
import styles from "./auth.module.css";

export type Country = { iso2: string; name: string; dialCode: string; flag?: string };

const FALLBACK_COUNTRY: Country = { iso2: "in", name: "India", dialCode: "+91" };
const FALLBACK_COUNTRIES: Country[] = [
  FALLBACK_COUNTRY,
  { iso2: "us", name: "United States", dialCode: "+1" },
  { iso2: "gb", name: "United Kingdom", dialCode: "+44" },
  { iso2: "ae", name: "United Arab Emirates", dialCode: "+971" },
  { iso2: "ca", name: "Canada", dialCode: "+1" },
  { iso2: "au", name: "Australia", dialCode: "+61" },
];

let countriesRequest: Promise<Country[]> | null = null;

function loadCountries() {
  if (!LOCATION_BASE) return Promise.resolve(FALLBACK_COUNTRIES);
  if (countriesRequest) return countriesRequest;

  countriesRequest = fetch(`${LOCATION_BASE}/api/location/countries`, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error(`Country service returned HTTP ${response.status}.`);
      return response.json();
    })
    .then((payload) => {
      const list = Array.isArray(payload?.data) ? payload.data : [];
      const mappedCountries = list.map((item: { code?: string; name?: string; phone_code?: string; flag_url?: string }) => ({
        iso2: item.code?.toLowerCase() ?? "",
        name: item.name ?? "",
        dialCode: item.phone_code ?? "",
        flag: item.flag_url,
      })).filter((item: Country) => item.iso2 && item.dialCode);
      return mappedCountries.length ? mappedCountries : FALLBACK_COUNTRIES;
    })
    .catch(() => {
      countriesRequest = null;
      return FALLBACK_COUNTRIES;
    });

  return countriesRequest;
}

type PhoneInputProps = {
  id?: string;
  label?: string;
  value: string;
  country: Country | null;
  onChange?: (value: string, country: Country) => void;
  error?: string;
  countries?: Country[];
  previewState?: "hover" | "focused";
  status?: "default" | "error" | "success" | "loading";
  statusMessage?: string;
  showRequiredIndicator?: boolean;
};

export default function PhoneInput({ id = "phone", label = "Phone Number", value, country, onChange, error, countries: countryOptions, previewState, status = error ? "error" : "default", statusMessage, showRequiredIndicator = true }: PhoneInputProps) {
  const [countries, setCountries] = useState<Country[]>(countryOptions ?? []);
  const availableCountries = countryOptions ?? countries;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (countryOptions) return;
    let active = true;
    loadCountries().then((loadedCountries) => {
      if (active) setCountries(loadedCountries);
    });
    return () => {
      active = false;
    };
  }, [countryOptions]);

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filteredCountries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return availableCountries.filter((item) => !needle || `${item.name} ${item.iso2} ${item.dialCode}`.toLowerCase().includes(needle));
  }, [availableCountries, query]);

  const selected = country ?? availableCountries.find((item) => item.iso2 === "in") ?? availableCountries[0] ?? FALLBACK_COUNTRY;
  const statusClass = status === "error" ? styles.statusError : status === "success" ? styles.statusSuccess : status === "loading" ? styles.statusLoading : "";
  const previewClass = previewState ? styles[previewState] : "";
  const message = statusMessage ?? error;

  return (
    <div className={styles.field} ref={wrapperRef}>
      <label htmlFor={id}>{label}{showRequiredIndicator ? <span> *</span> : null}</label>
      <div className={`${styles.phoneField} ${open ? styles.fieldFocused : ""} ${statusClass} ${previewClass}`}>
        <button
          aria-expanded={open}
          aria-label={`Select country, currently ${selected?.name ?? selected?.dialCode ?? "unknown country"}`}
          className={styles.countryButton}
          type="button"
          onClick={() => setOpen((current) => !current)}
        >
          {selected?.flag ? <img src={selected.flag} alt="" width="18" height="13" /> : <span className={styles.flagPlaceholder} />}
          <span>{selected?.dialCode ?? "+--"}</span>
          <Image className={styles.chevron} src={DropdownIcon} alt="" aria-hidden="true" width={18} height={18} />
        </button>
        <input
          id={id}
          className={styles.authInput}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={value.replace(/\D/g, "").slice(0, 10)}
          onChange={(event) => { if (selected) onChange?.(event.target.value.replace(/\D/g, "").slice(0, 10), selected); }}
          placeholder="Enter your phone number"
          required
        />
      </div>
      {message && <p className={`${styles.error} ${status === "success" ? styles.successMessage : ""}`}>{message}</p>}
      {open && (
        <div className={styles.countryDropdown} role="listbox">
          <input className={styles.countrySearch} autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search countries" aria-label="Search countries" />
          <div className={styles.countryList}>
            {filteredCountries.map((item) => (
              <button key={item.iso2} className={`${styles.countryOption} ${item.iso2 === selected?.iso2 ? styles.countryOptionSelected : ""}`} type="button" onClick={() => { onChange?.(value, item); setOpen(false); setQuery(""); }}>
                {item.flag ? <img src={item.flag} alt="" width="18" height="13" /> : <span className={styles.flagPlaceholder} />}
                <span>{item.name}</span><small>{item.dialCode}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
