import type { ComponentProps, ReactNode } from "react";
import Link from "@/components/layout/route-link";

import { cn } from "@/lib/cn";

type ButtonLinkVariant = "primary" | "secondary";
type ButtonLinkSize = "sm" | "md";
type ButtonLinkArrow = "right" | "up-right";

type ButtonLinkProps = Omit<
  ComponentProps<typeof Link>,
  "children" | "className"
> & {
  children: ReactNode;
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
  arrow?: ButtonLinkArrow;
  className?: string;
};

const variantClasses: Record<ButtonLinkVariant, string> = {
  primary: "bg-accent-solid text-accent-foreground hover:bg-accent-solid-hover",
  secondary:
    "border border-foreground/50 text-foreground hover:border-accent hover:text-accent",
};

const sizeClasses: Record<ButtonLinkSize, string> = {
  sm: "min-h-11 px-5 py-2",
  md: "min-h-[3.25rem] px-6 py-3 text-[0.95rem]",
};

export function ArrowIcon({ direction }: { direction: ButtonLinkArrow }) {
  if (direction === "right") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="size-5"
      >
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-5">
      <path
        d="M3 13 13 3M4 3h9v9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  arrow,
  className,
  ...linkProps
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "group relative inline-flex shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full text-sm font-medium",
        "transition-[transform,border-color,background-color,color,box-shadow] duration-300 ease-out",
        "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...linkProps}
    >
      {children}
      {arrow ? (
        <span
          className={cn(
            "transition-transform",
            arrow === "right"
              ? "group-hover:translate-x-1"
              : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          )}
        >
          <ArrowIcon direction={arrow} />
        </span>
      ) : null}
    </Link>
  );
}
