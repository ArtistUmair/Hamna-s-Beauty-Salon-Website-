import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "darkOutline";
};

const variants = {
  primary:
    "bg-charcoal text-ivory shadow-glow hover:-translate-y-0.5 hover:bg-[#201a1c]",
  secondary:
    "border border-rose/40 bg-white/75 text-charcoal shadow-soft hover:-translate-y-0.5 hover:border-rose hover:bg-white",
  ghost: "text-charcoal hover:bg-rose/10",
  light:
    "bg-ivory text-charcoal shadow-glow hover:-translate-y-0.5 hover:bg-white",
  darkOutline:
    "border border-ivory/25 bg-ivory/10 text-ivory shadow-soft hover:-translate-y-0.5 hover:bg-ivory/20"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  const classes = `focus-ring inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (href.startsWith("#")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
