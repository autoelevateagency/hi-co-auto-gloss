"use client";

import type { ReactElement } from "react";

import { CONTACTS } from "@/data/site";

type BookCallButtonProps = {
  label: string;
  className?: string;
  onClick?: () => void;
};

export const BookCallButton = ({
  label,
  className = "btn p",
  onClick,
}: BookCallButtonProps): ReactElement => {
  return (
    <a className={className} href={CONTACTS[0].tel} onClick={onClick}>
      {label}
    </a>
  );
};
