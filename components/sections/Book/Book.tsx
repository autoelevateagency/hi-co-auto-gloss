"use client";

import type { ReactElement } from "react";

import { BookCallButton } from "@/components/BookCallButton/BookCallButton";
import { useLocale } from "@/context/LocaleContext";
import { CONTACTS } from "@/data/site";

export const Book = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.book;

  return (
    <section id="book" className="sec">
      <span className="lab">{t.label}</span>
      <h2>{t.title}</h2>
      <p className="l">{t.copy}</p>

      <div className="contacts">
        <span className="contacts-lab">{t.contactsHeading}</span>
        <ul className="contacts-list">
          {CONTACTS.map((contact) => (
            <li key={contact.phone}>
              <a href={contact.tel}>
                <span>{contact.name}</span>
                <span>{contact.phone}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="row">
        <BookCallButton label={t.bookCta} />
        <a className="btn s" href={CONTACTS[0].tel}>
          {t.enquireCta}
        </a>
      </div>
      <p className="where">{t.where}</p>
    </section>
  );
};
