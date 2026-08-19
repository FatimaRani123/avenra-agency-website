import type { ReactNode } from "react";

type SectionHeadingProps = {
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
  className?: string;
};

export function SectionHeading({
  number,
  label,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`}>
      <p className="section-label">
        {label} <span>{number}</span>
      </p>
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}
