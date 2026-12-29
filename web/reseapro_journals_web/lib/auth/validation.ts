export type AuthFieldErrors = Record<string, string>;

export function required(value: string, label: string) {
  return value.trim() ? "" : `${label} is required.`;
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address.";
}

export function strongPassword(value: string) {
  return value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value)
    ? ""
    : "Use at least 8 characters with upper/lowercase letters, a number, and a symbol.";
}

export function validateEmail(value: string): string {
  return required(value, "Email") || validEmail(value);
}

export function validatePassword(value: string): string {
  return required(value, "Password") || strongPassword(value);
}
