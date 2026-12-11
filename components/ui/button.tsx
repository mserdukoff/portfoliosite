import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Print buttons, all pills. primary = solid teal block that lifts onto a red offset shadow;
 * secondary = outline that inverts on hover; ghost = takes the surrounding colour; accent = tinted
 * by the surrounding `.hue-*`.
 */
export const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap",
    "font-mono font-normal tracking-[0.01em] no-underline outline-none",
    "transition-[transform,box-shadow,background-color,color,border-color] duration-150 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  ],
  {
    variants: {
      variant: {
        primary:
          "border border-teal bg-teal text-cream hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--red)] active:translate-y-0 active:shadow-none",
        secondary:
          "border border-current bg-transparent text-ink hover:bg-ink hover:text-paper",
        accent:
          "border border-hue-500 bg-hue-100 text-hue-700 hover:bg-hue-500 hover:text-paper",
        ghost: "border border-transparent text-current hover:bg-[color-mix(in_srgb,currentColor_10%,transparent)]",
        link: "rounded-none border-0 p-0 text-ink underline decoration-rule-2 decoration-1 underline-offset-4 hover:decoration-ink active:scale-100",
      },
      size: {
        sm: "h-9 rounded-full px-4 text-[0.6875rem]",
        md: "h-11 rounded-full px-5 text-[0.71875rem]",
        lg: "h-12 rounded-full px-6 text-[0.8125rem]",
        icon: "size-10 rounded-full",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Common = VariantProps<typeof buttonVariants> & {
  /** Leading icon (lucide). */
  icon?: React.ReactNode;
  /** Trailing icon, e.g. <ArrowUpRight />. */
  iconRight?: React.ReactNode;
};

type ButtonProps = Common & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = Common &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

/**
 * <Button onClick>Copy</Button>, or <Button href="/work">Case study</Button> (internal -> next/link,
 * http(s)/mailto -> <a> opening externally for http).
 */
export function Button(props: ButtonProps | AnchorProps) {
  const { variant, size, icon, iconRight, className, children, ...rest } = props;
  const cls = cn(buttonVariants({ variant, size }), className);
  const content = (
    <>
      {icon}
      {children}
      {iconRight}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchor } = rest as AnchorProps;
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={cls} {...anchor}>
          {content}
        </Link>
      );
    }
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
        {...anchor}
      >
        {content}
      </a>
    );
  }

  const { type = "button", ...button } = rest as ButtonProps;
  return (
    <button type={type} className={cls} {...button}>
      {content}
    </button>
  );
}
