"use client";

import type { ReactElement } from "react";

import { useLocale } from "@/context/LocaleContext";
import {
  CONTACTS,
  EXTRAS,
  SERVICES,
  VEHICLE_TIERS,
  type ExtraId,
  type ServiceId,
  type VehicleTierId,
} from "@/data/site";

const SERVICE_COPY_KEY: Record<ServiceId, "exterior" | "interior" | "full"> = {
  exterior: "exterior",
  interior: "interior",
  full: "full",
};

const EXTRA_COPY_KEY: Record<ExtraId, "ceramic" | "headlight"> = {
  ceramic: "ceramic",
  headlight: "headlight",
};

export const Services = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.services;
  const primaryTel = CONTACTS[0].tel;

  return (
    <section id="services" className="sec">
      <div className="svc-head">
        <div>
          <span className="lab">{t.label}</span>
          <h2>{t.title}</h2>
        </div>
      </div>

      <div className="svc-list">
        {SERVICES.map((service) => {
          const copy = t[SERVICE_COPY_KEY[service.id]];

          return (
            <article
              key={service.id}
              className={`svc ${service.popular ? "svc-pop" : ""}`}
            >
              <div className="svc-top">
                <span className="svc-idx">{service.index}</span>
                <div className="svc-badges">
                  {service.mobile ? (
                    <span className="svc-badge">{t.mobileBadge}</span>
                  ) : null}
                  {service.popular ? (
                    <span className="svc-badge svc-badge-hot">
                      {t.popularBadge}
                    </span>
                  ) : null}
                </div>
              </div>

              <h3>{copy.title}</h3>
              <div className="pr">
                <sup>{t.priceFrom}</sup>${service.priceFrom}
              </div>
              <p className="svc-copy">{copy.copy}</p>

              <div className="svc-table" role="table" aria-label={copy.title}>
                <div className="svc-tr svc-th" role="row">
                  <span role="columnheader">{t.vehicleHeading}</span>
                  <span role="columnheader">{t.priceHeading}</span>
                </div>
                {VEHICLE_TIERS.map((tier: VehicleTierId) => (
                  <div className="svc-tr" role="row" key={tier}>
                    <span role="cell">{t.vehicles[tier]}</span>
                    <span role="cell">${service.prices[tier]}</span>
                  </div>
                ))}
              </div>

              <div className="svc-tags">
                {service.included.map((item) => {
                  const label =
                    copy.includedLabels[
                      item.key as keyof typeof copy.includedLabels
                    ] ?? item.key;

                  return (
                    <span className="svc-tag" key={item.key}>
                      {label} ({item.count})
                    </span>
                  );
                })}
              </div>

              <p className="svc-best">
                <strong>{t.bestForLabel}</strong> {copy.bestFor}
              </p>

              {copy.steamNote ? (
                <p className="svc-note">{copy.steamNote}</p>
              ) : null}

              <a className="eq" href={primaryTel}>
                {copy.book}
              </a>
            </article>
          );
        })}
      </div>

      <div className="extras">
        <div className="extras-head">
          <div>
            <span className="lab">{t.extras.label}</span>
            <h3 className="extras-title">{t.extras.title}</h3>
          </div>
          <p className="extras-copy">{t.extras.copy}</p>
        </div>

        <div className="extras-grid">
          {EXTRAS.map((extra) => {
            const copy = t.extras[EXTRA_COPY_KEY[extra.id]];

            return (
              <article key={extra.id} className="extra">
                <div className="extra-top">
                  <h4>{copy.title}</h4>
                  <div className="extra-price">{copy.priceLabel}</div>
                </div>
                <p>{copy.copy}</p>
                <ul className="extra-list">
                  {copy.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                {copy.note ? <p className="svc-note">{copy.note}</p> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
