import Link from "next/link";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type ClassProps = { className?: string; children?: ReactNode };

function join(...parts: Array<string | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Section({
  id,
  className,
  children,
}: ClassProps & { id?: string }) {
  return (
    <section id={id} className={join("section-padding", className)}>
      {children}
    </section>
  );
}

export function Card({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={join("card", className)} {...rest}>
      {children}
    </div>
  );
}

type ButtonLinkProps = ClassProps & { href?: string };

export function BtnPrimary({ href = "#donate", className, children }: ButtonLinkProps) {
  return (
    <a href={href} className={join("btn btn-primary", className)}>
      {children}
    </a>
  );
}

export function BtnSecondary({ href = "#contact", className, children }: ButtonLinkProps) {
  return (
    <a href={href} className={join("btn btn-secondary", className)}>
      {children}
    </a>
  );
}

export function NavLink({
  href,
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export function Nav({ className, children }: ClassProps) {
  return <nav className={className}>{children}</nav>;
}

export function Footer() {
  return (
    <footer className="bg-green-900 text-green-50 py-8">
      <div className="container-max text-sm">
        <p>GOVIND MADHAV SEWA FOUNDATION</p>
        <p className="text-green-200">CIN: U88900MP2026NPL088556 | ROC Gwalior | Sehore, Madhya Pradesh 466114</p>
      </div>
    </footer>
  );
}
