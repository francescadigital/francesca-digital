"use client";
import { usePathname } from "next/navigation";
import { Action, Label } from "../channel";
import { contactDetails } from "@/data/contact";
export function ContactCtaSection() {
  const contact = usePathname() === "/contact";
  return (
    <div className="invitation">
      <Label>Контакты</Label>
      <h2>{contact ? "Напишите нам" : "Обсудим задачу?"}</h2>
      <div className="actions">
        {!contact && <Action href="/contact">Заполнить бриф</Action>}
        <a className="email" href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
        </a>
      </div>
    </div>
  );
}
