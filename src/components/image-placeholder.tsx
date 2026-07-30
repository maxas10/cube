import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A blank stand-in for a photo that hasn't been added yet. Swap these out for
 * `<img>` tags once the club has real photos.
 */
export function ImagePlaceholder({
  className,
  label,
  ...props
}: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div
      role="img"
      aria-label={label ?? "Image placeholder"}
      className={cn(
        "flex w-full items-center justify-center overflow-hidden rounded-xl border border-dashed bg-muted/40",
        className,
      )}
      {...props}
    >
      {label ? <span className="px-4 text-center text-sm text-muted-foreground/70">{label}</span> : null}
    </div>
  );
}
