"use client";

import { useState, useSyncExternalStore } from "react";

import styles from "./contact.module.css";

const subscribe = () => () => {};

export function CopyEmail({ email }: { email: string }) {
  const canCopy = useSyncExternalStore(
    subscribe,
    () => Boolean(navigator.clipboard?.writeText),
    () => false,
  );
  const [message, setMessage] = useState("");

  if (!canCopy) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Адрес скопирован.");
    } catch {
      setMessage(
        "Не удалось скопировать адрес. Выделите его и скопируйте вручную.",
      );
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Скопировать адрес"
        title="Скопировать адрес"
        className={styles.copy}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        >
          <rect x="7" y="7" width="10" height="11" rx="2" />
          <path d="M4 13a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
      <span role="status" className={styles.notice}>
        {message}
      </span>
    </>
  );
}
