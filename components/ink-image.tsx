import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  /** Sizing classes for the frame, e.g. "aspect-[16/10]". */
  className?: string;
};

/**
 * A screenshot rendered as a one-ink duotone that resolves to full colour on hover/focus.
 * Wrap it (or an ancestor link) in `.ink-group` to trigger the reveal from the whole card.
 */
export function InkImage({ src, alt, width, height, priority, sizes, className }: Props) {
  return (
    <div className={cn("ink-image", className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes ?? "(min-width: 1152px) 880px, 100vw"}
      />
    </div>
  );
}
