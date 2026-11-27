"use client";

import type { ReactElement } from "react";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { SERVICES, SITE, type ServiceId } from "@/data/site";

const SERVICE_COPY_KEY: Record<
  ServiceId,
  "exterior" | "interior" | "full"
> = {
  exterior: "exterior",
  interior: "interior",
  full: "full",
};

export const Services = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.services;

  return (
    <section id="services" className="sec">
      <span className="lab">{t.label}</span>
      <h2>{t.title}</h2>

      {SERVICES.map((service) => {
        const copy = t[SERVICE_COPY_KEY[service.id]];
        const photoFirst = service.layout !== "s2";

        return (
          <article key={service.id} className={`sv ${service.layout}`}>
            {photoFirst ? (
              <PhotoSlot label={copy.photoLabel} light reveal />
            ) : null}
            <div className="t">
              <h3>{copy.title}</h3>
              <p>{copy.copy}</p>
              <div className="pr">
                <sup>{t.priceFrom}</sup>
                {service.price}
              </div>
              <span className="fr">{t.priceNote}</span>
              <br />
              <a
                className="eq"
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.enquire}
              </a>
            </div>
            {!photoFirst ? (
              <PhotoSlot label={copy.photoLabel} light reveal />
            ) : null}
          </article>
        );
      })}
    </section>
  );
};
