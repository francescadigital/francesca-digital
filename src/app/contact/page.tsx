import { Suspense } from "react";

import { Icon, Label, Mark } from "@/components/channel";
import { contactDetails } from "@/data/contact";
import { createMetadata } from "@/lib/seo";
import { Brief } from "./brief";
import { CopyEmail } from "./copy-email";
import styles from "./contact.module.css";

export const metadata = createMetadata({
  title: "Контакты и бриф",
  description:
    "Расскажите Francesca Digital, какой сайт вы хотите создать или изменить. Подготовьте письмо по брифу или напишите напрямую.",
  path: "/contact",
});

function EmailTemplate() {
  const body = [
    "Что нужно сделать?",
    "Для кого предназначен сайт?",
    "Ссылка на сайт, если есть",
    "Ваше имя и адрес для ответа",
  ].join("\r\n\r\n");

  return (
    <div className={styles.template}>
      <h2>Бриф в письме</h2>
      <p>
        Расскажите, кто будет пользоваться сайтом и с какой целью. Если сайт уже
        работает, добавьте ссылку и опишите, что хотите изменить.
      </p>
      <a
        className="btn"
        href={`mailto:${contactDetails.email}?subject=${encodeURIComponent("Задача для студии")}&body=${encodeURIComponent(body)}`}
      >
        Открыть бриф в почте <Icon name="arrow" />
      </a>
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="brief block">
      <div>
        <Label>Контакты</Label>
        <h1>
          Расскажите
          <br />
          <span className="display-accent">о задаче</span>
        </h1>
        <p>Заполните короткий бриф или напишите нам на почту.</p>
        <div className={styles.address}>
          <a className="email" href={`mailto:${contactDetails.email}`}>
            {contactDetails.email}
          </a>
          <CopyEmail email={contactDetails.email} />
        </div>
        <div className="broadcast" aria-hidden="true">
          <Mark />
        </div>
      </div>
      <Suspense fallback={<EmailTemplate />}>
        <Brief />
      </Suspense>
    </section>
  );
}
