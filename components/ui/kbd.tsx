import { cn } from "@/lib/utils";

/** A keyboard key that looks like a key. <Kbd>⌘K</Kbd>. Uses the shared `kbd.key` style. */
export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd className={cn("key", className)} {...props} />;
}
