import type { ReactElement } from "react";

type PhotoSlotProps = {
  label: string;
  src?: string;
  light?: boolean;
  reveal?: boolean;
  className?: string;
};

export const PhotoSlot = ({
  label,
  src,
  light = false,
  reveal = false,
  className = "",
}: PhotoSlotProps): ReactElement => {
  const classes = [
    "ph",
    light ? "lt" : "",
    reveal ? "rv" : "",
    src ? "has" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      data-label={label}
      style={src ? { backgroundImage: `url(${src})` } : undefined}
    />
  );
};
