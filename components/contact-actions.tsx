"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

function useCopy() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
  return { copied, copy };
}

/** Secondary button that copies the email address. */
export function CopyEmailButton({
  size,
  variant = "secondary",
  className,
}: {
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const { copied, copy } = useCopy();
  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={copy}
        className={className}
        icon={copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      >
        {copied ? "Copied" : "Copy email"}
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}

export function ContactActions() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a href={`mailto:${site.email}`} className="link text-[clamp(1.375rem,3vw,2rem)] tracking-[-0.02em]">
        {site.email}
      </a>
      <CopyEmailButton />
    </div>
  );
}
