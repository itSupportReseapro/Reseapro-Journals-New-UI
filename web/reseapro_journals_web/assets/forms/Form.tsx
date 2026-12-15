import type { FormHTMLAttributes } from "react";

export type FormProps = FormHTMLAttributes<HTMLFormElement>;

export default function Form(props: FormProps) {
  return <form {...props} />;
}
