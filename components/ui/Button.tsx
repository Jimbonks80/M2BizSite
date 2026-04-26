import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "filled" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-0)]";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-xs",
  lg: "px-7 py-3.5 text-sm",
};

const variants: Record<Variant, string> = {
  filled:
    "bg-[var(--color-accent)] text-[var(--color-surface-0)] hover:bg-[var(--color-accent-deep)] hover:text-white",
  ghost:
    "border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps &
  Omit<ComponentProps<typeof Link>, keyof CommonProps> & { href: string };

type ButtonProps = CommonProps &
  Omit<ComponentProps<"button">, keyof CommonProps> & { href?: undefined };

export function Button(props: AnchorProps | ButtonProps) {
  const variant = props.variant ?? "filled";
  const size = props.size ?? "md";
  const classes = cn(base, sizes[size], variants[variant], props.className);

  if ("href" in props && props.href) {
    const { variant: _v, size: _s, className: _c, children, ...rest } = props;
    return (
      <Link {...rest} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children, ...rest } =
    props as ButtonProps;
  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
