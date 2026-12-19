import type { PropsWithChildren } from "react";

type SectionProps = PropsWithChildren<{
  id?: string;
  className?: string;
}>;

type ButtonProps = PropsWithChildren<{
  className?: string;
}>;

export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      {children}
    </section>
  );
}

export function BtnPrimary({ className = "", children }: ButtonProps) {
  return (
    <a className={`btn btn-primary ${className}`} href="#donate">
      {children}
    </a>
  );
}

export function BtnSecondary({ className = "", children }: ButtonProps) {
  return (
    <a className={`btn btn-secondary ${className}`} href="#contact">
      {children}
    </a>
  );
}

export function Card({ className = "", children }: ButtonProps) {
  return <div className={`card ${className}`}>{children}</div>;
}
