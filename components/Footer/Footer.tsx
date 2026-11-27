"use client";

import { useEffect, useState, type ReactElement } from "react";

import { Logo } from "@/components/Logo/Logo";
import { useLocale } from "@/context/LocaleContext";
import { SITE } from "@/data/site";

export const Footer = (): ReactElement => {
  const { dictionary } = useLocale();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="site-footer">
      <div>
        <Logo />
        <p>{dictionary.footer.blurb}</p>
      </div>
      <div>
        <h4>{dictionary.footer.servicesHeading}</h4>
        <ul>
          <li>
            <a href="#services">{dictionary.services.exterior.title}</a>
          </li>
          <li>
            <a href="#services">{dictionary.services.interior.title}</a>
          </li>
          <li>
            <a href="#services">{dictionary.services.full.title}</a>
          </li>
        </ul>
      </div>
      <div>
        <h4>{dictionary.footer.locationHeading}</h4>
        <ul>
          <li>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram {SITE.instagramHandle}
            </a>
          </li>
          <li>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2679D8" }}
            >
              {dictionary.footer.bookLink}
            </a>
          </li>
        </ul>
      </div>
      <div className="cp">
        <span>
          © {year} {dictionary.footer.copyright}
        </span>
        <span>{dictionary.footer.metaLine}</span>
      </div>
    </footer>
  );
};
