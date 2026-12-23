"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

import { Icon } from "@/components/channel";
import { contactDetails } from "@/data/contact";
import { services } from "@/data/services";
import styles from "./contact.module.css";

type Letter = {
  subject: string;
  body: string;
};

function focusHeading(title: HTMLHeadingElement | null) {
  title?.focus();
}

function Draft({ subject, body }: Letter) {
  const [message, setMessage] = useState("");
  const preview = useRef<HTMLPreElement>(null);
  const encodedBody = encodeURIComponent(body);
  const mailto = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setMessage("Текст скопирован.");
    } catch {
      if (preview.current)
        window.getSelection()?.selectAllChildren(preview.current);
      setMessage("Скопируйте выделенный текст вручную или скачайте файл.");
    }
  }

  return (
    <section id="draft" className={styles.draft} aria-labelledby="draft-title">
      <h2 id="draft-title" tabIndex={-1} ref={focusHeading}>
        Черновик письма
      </h2>
      <pre ref={preview}>{body}</pre>
      <div className={styles.actions}>
        <a className="btn" href={mailto}>
          Открыть почту <Icon name="arrow" />
        </a>
        <button className="more" id="copy" type="button" onClick={copy}>
          Скопировать текст
        </button>
        <a
          className="more"
          download="francesca-brief.txt"
          href={`data:text/plain;charset=utf-8,${encodedBody}`}
        >
          Скачать .txt
        </a>
      </div>
      <span className={styles.notice} role="status">
        {message}
      </span>
      <p>
        Если почтовое приложение не открылось или обрезало текст, скопируйте
        черновик и отправьте его на {contactDetails.email}.
      </p>
    </section>
  );
}

export function Brief() {
  const requested = useSearchParams().get("service");
  const initial = services.find(({ id }) => id === requested) ?? services[0];
  const [service, setService] = useState(initial);
  const [letter, setLetter] = useState<Letter | null>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const goal = value("goal");
    const url = value("url");
    const client = value("client");
    const reply = value("reply");

    if (!goal) {
      const field = form.elements.namedItem("goal") as HTMLTextAreaElement;
      field.setCustomValidity("Опишите задачу.");
      field.reportValidity();
      return;
    }

    const body = [service.title, goal, url, [client, reply].join("\n")]
      .filter(Boolean)
      .join("\n\n")
      .replaceAll("\n", "\r\n");
    setLetter({ subject: service.title, body });
  }

  return (
    <form
      className={styles.brief}
      aria-label="Бриф"
      onSubmit={prepare}
      onChange={() => setLetter(null)}
    >
      <fieldset>
        <legend>Что нужно сделать?</legend>
        {services.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="job"
              value={item.id}
              checked={service.id === item.id}
              onChange={() => setService(item)}
            />
            {item.title}
          </label>
        ))}
      </fieldset>
      <label>
        О проекте
        <textarea
          maxLength={1200}
          name="goal"
          required
          placeholder={service.prompt}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>
      <label>
        Ссылка на сайт, если есть
        <input
          type="url"
          name="url"
          maxLength={512}
          placeholder="https://"
          pattern="https?://.+"
          title="Укажите ссылку с https:// или http://"
        />
      </label>
      <label>
        Ваше имя
        <input
          name="client"
          required
          autoComplete="name"
          maxLength={100}
          pattern=".*\S.*"
          title="Введите имя"
        />
      </label>
      <label>
        Электронная почта
        <input
          type="email"
          required
          name="reply"
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <button type="submit" className="btn">
        Собрать письмо <Icon name="arrow" />
      </button>
      <p>
        Сайт подготовит черновик. Проверьте его и отправьте сами из своей почты.{" "}
        <a
          className={styles.policy}
          href="/privacy"
          target="_blank"
          rel="noopener"
          aria-label="Как используются данные (в новой вкладке)"
        >
          Как используются данные
        </a>
      </p>
      {letter && <Draft {...letter} />}
    </form>
  );
}
