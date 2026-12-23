"use client";
import Link from "@/components/layout/route-link";
import { usePathname } from "next/navigation";
import { Mark } from "../channel";

const navigation = [
  { label: "Услуги", href: "/services" },
  { label: "Портфолио", href: "/work" },
  { label: "Подход", href: "/#process" },
  { label: "Контакты", href: "/contact" },
];

export function Brand() {
  return (
    <Link href="/" translate="no" className="logo">
      <Mark />
      Francesca Digital
    </Link>
  );
}
export function NavigationLinks() {
  const path = usePathname();
  return navigation.map(({ label, href }) => (
    <Link
      key={href}
      aria-current={path === href ? "page" : undefined}
      href={href}
    >
      {label}
    </Link>
  ));
}
