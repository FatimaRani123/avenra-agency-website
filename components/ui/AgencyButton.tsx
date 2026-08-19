import type { AnchorHTMLAttributes, ReactNode } from "react";

type AgencyButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
};

/** A semantic link component for CTA-style navigation. */
export function AgencyButton({ children, className = "", href, ...props }: AgencyButtonProps) {
  return (
    <a className={className} href={href} {...props}>
      {children}
    </a>
  );
}
