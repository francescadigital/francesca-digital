"use client";
import { useEffect, useRef } from "react";

import { Icon } from "../channel";
import { NavigationLinks } from "./navigation";

export function MobileNavigation() {
  const root = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      const menu = root.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    }
    function escape(event: KeyboardEvent) {
      const menu = root.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details ref={root} className="mobile-menu">
      <summary id="menu" aria-label="Меню">
        <Icon name="menu" />
      </summary>
      <nav
        aria-label="Мобильная навигация"
        onClick={(event) => {
          if ((event.target as Element).closest("a") && root.current)
            root.current.open = false;
        }}
      >
        <NavigationLinks />
      </nav>
    </details>
  );
}
