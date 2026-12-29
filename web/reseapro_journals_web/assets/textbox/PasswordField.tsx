"use client";

import Image from "next/image";
import { useState } from "react";
import EyeIcon from "../icons/textbox-icon/eye.svg";
import EyeOffIcon from "../icons/textbox-icon/eye-off.svg";
import InputField from "./InputField";
import type { InputFieldProps } from "./types";
import styles from "./password-field.module.css";

export default function PasswordField(props: Omit<InputFieldProps, "type" | "endAdornment">) {
  const [visible, setVisible] = useState(false);

  return (
    <InputField
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          type="button"
          className={styles.toggle}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          <Image src={visible ? EyeIcon : EyeOffIcon} alt="" aria-hidden="true" width={16} height={16} />
        </button>
      }
    />
  );
}
