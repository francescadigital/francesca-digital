"use client";

import Link from "next/link";
import { createContext, useContext, type ComponentProps } from "react";

export const RouteNavigation = createContext<
  | ((href: URL, options: { replace?: boolean; scroll?: boolean }) => boolean)
  | null
>(null);

export default function RouteLink({
  href,
  as,
  replace,
  scroll,
  onNavigate,
  ...props
}: ComponentProps<typeof Link>) {
  const navigate = useContext(RouteNavigation);

  return (
    <Link
      {...props}
      href={href}
      as={as}
      replace={replace}
      scroll={scroll}
      onNavigate={(event) => {
        if (onNavigate) {
          onNavigate(event);
          return;
        }
        const destination = as ?? href;
        if (typeof destination !== "string" || !navigate) return;
        if (navigate(new URL(destination, location.href), { replace, scroll }))
          event.preventDefault();
      }}
    />
  );
}
