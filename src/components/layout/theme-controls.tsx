"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "../channel";
import { permitsMotion, stopLighting, trackLighting } from "./interface-motion";
import { snowstorm } from "./snowstorm";

const motion = () =>
  matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
const readTheme = () => Number(document.documentElement.dataset.theme);
function subscribe(listener: () => void) {
  window.addEventListener("fd-change", listener);
  return () => window.removeEventListener("fd-change", listener);
}

// Bit 0 controls light, bit 1 controls winter. Changes always preserve the other bit.
function toggle(bit: 1 | 2) {
  const value = String(readTheme() ^ bit);
  document.documentElement.dataset.theme = value;
  try {
    localStorage.setItem("fd-theme", value);
  } catch {
    /* Private browsing may block storage. */
  }
  window.dispatchEvent(new Event("fd-change"));
}
export function ThemeControls() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 0);
  const light = Boolean(theme & 1);
  const winter = Boolean(theme & 2);
  const storm = useRef<ReturnType<typeof snowstorm> | null>(null);

  useEffect(() => {
    const preference = motion();
    function stop() {
      storm.current?.();
      stopLighting();
    }
    preference.addEventListener("change", stop);
    return () => {
      preference.removeEventListener("change", stop);
      stop();
    };
  }, []);

  function season() {
    storm.current?.();
    stopLighting();
    if (!permitsMotion()) {
      toggle(2);
      return;
    }
    storm.current = snowstorm(readTheme() < 2, () => toggle(2));
  }
  function lighting(button: HTMLButtonElement) {
    stopLighting();
    if (
      !document.startViewTransition ||
      !permitsMotion() ||
      document.querySelector(
        "#route-window[data-phase], .winter-particles:not([data-settled])",
      )
    ) {
      toggle(1);
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--light-origin", `${x}px ${y}px`);
    root.style.setProperty("--light-radius", `${Math.ceil(radius) + 1}px`);
    root.dataset.themeSnapshot = "";
    trackLighting(document.startViewTransition(() => toggle(1)));
  }
  return (
    <>
      <button
        id="light"
        aria-pressed={light}
        aria-label="Светлая тема"
        title={light ? "Тёмная тема" : "Светлая тема"}
        onClick={(event) => lighting(event.currentTarget)}
      >
        <Icon name={light ? "moon" : "sun"} />
      </button>
      <button
        id="winter"
        onClick={season}
        aria-pressed={winter}
        aria-label="Зима"
        title="Зимнее оформление"
      >
        <Icon name="snow" />
        <span>Зима</span>
      </button>
    </>
  );
}
