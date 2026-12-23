"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, type ReactNode } from "react";
import { Mark } from "../channel";
import { permitsMotion, stopLighting } from "./interface-motion";
import { RouteNavigation } from "./route-link";

type Destination = {
  url: URL;
  options: { replace?: boolean; scroll?: boolean };
};

type Passage = {
  phase: "closing" | "covered" | "opening";
  destination: Destination;
  queued?: Destination;
  animation?: Animation;
  timeout?: number;
};

export function RouteSignal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const passage = useRef<Passage | null>(null);

  const reset = useCallback(() => {
    const current = passage.current;
    passage.current = null;
    current?.animation?.cancel();
    window.clearTimeout(current?.timeout);
    if (root.current) delete root.current.dataset.phase;
  }, []);

  const go = useCallback(
    ({ url, options }: Destination) => {
      const href = url.pathname + url.search + url.hash;
      if (options.replace) router.replace(href, options);
      else router.push(href, options);
    },
    [router],
  );

  const close = useCallback(
    (destination: Destination) => {
      if (!sheet.current?.animate || !root.current || !permitsMotion()) {
        go(destination);
        return;
      }

      stopLighting();
      const current: Passage = { phase: "closing", destination };
      passage.current = current;
      root.current.dataset.phase = "closing";
      const animation = sheet.current.animate(
        { transform: ["translate3d(-108%, 0, 0)", "translate3d(0, 0, 0)"] },
        {
          duration: 245,
          easing: "cubic-bezier(.22,.73,.26,1)",
          fill: "forwards",
        },
      );
      current.animation = animation;
      animation.id = "francesca-route-signal";

      void animation.finished.then(() => {
        if (passage.current !== current || !root.current) return;
        current.phase = "covered";
        root.current.dataset.phase = "covered";
        animation.cancel();
        go(current.destination);
        // A slow or interrupted request must never leave the curtain in place.
        current.timeout = window.setTimeout(reset, 1600);
      }, resetIfCurrent);

      function resetIfCurrent() {
        if (passage.current === current) reset();
      }
    },
    [go, reset],
  );

  const navigate = useCallback(
    (url: URL, options: Destination["options"]) => {
      if (
        url.origin !== location.origin ||
        !sheet.current?.animate ||
        !permitsMotion()
      )
        return false;
      const destination = { url, options };
      const current = passage.current;
      if (url.pathname === location.pathname) {
        if (current?.phase === "closing") reset();
        return false;
      }
      if (document.querySelector(".winter-particles:not([data-settled])"))
        return false;

      if (!current) close(destination);
      else if (current.phase === "closing") current.destination = destination;
      else
        current.queued =
          url.href === current.destination.url.href ? undefined : destination;
      return true;
    },
    [close, reset],
  );

  useLayoutEffect(() => {
    const current = passage.current;
    if (!current || current.phase !== "covered") return;
    if (!sheet.current || !root.current || !permitsMotion()) {
      reset();
      return;
    }

    if (current.queued && current.queued.url.pathname !== pathname) {
      current.destination = current.queued;
      current.queued = undefined;
      window.clearTimeout(current.timeout);
      go(current.destination);
      current.timeout = window.setTimeout(reset, 1600);
      return;
    }

    window.clearTimeout(current.timeout);
    current.phase = "opening";
    root.current.dataset.phase = "opening";
    const animation = sheet.current.animate(
      { transform: ["translate3d(0, 0, 0)", "translate3d(108%, 0, 0)"] },
      { duration: 280, easing: "cubic-bezier(.6,.04,.66,.98)", fill: "both" },
    );
    animation.id = "francesca-route-signal";
    current.animation = animation;
    void animation.finished.then(
      () => {
        if (passage.current !== current) return;
        const next = current.queued;
        reset();
        if (next && next.url.pathname !== location.pathname) close(next);
      },
      () => {},
    );
  }, [close, go, pathname, reset]);

  useLayoutEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (forced-colors: active)",
    );
    function reduce() {
      if (!media.matches) return;
      const current = passage.current;
      reset();
      if (current?.phase === "closing") go(current.destination);
      else if (current?.queued) go(current.queued);
    }
    window.addEventListener("popstate", reset);
    window.addEventListener("pagehide", reset);
    media.addEventListener("change", reduce);
    return () => {
      window.removeEventListener("popstate", reset);
      window.removeEventListener("pagehide", reset);
      media.removeEventListener("change", reduce);
      reset();
    };
  }, [go, reset]);

  return (
    <RouteNavigation.Provider value={navigate}>
      {children}
      <div
        aria-hidden="true"
        id="route-window"
        className="route-window"
        translate="no"
        ref={root}
      >
        <div className="route-sheet" ref={sheet}>
          <div className="route-sheet__optics" />
          <div className="route-sheet__signature">
            <Mark />
            <span>Francesca Digital</span>
          </div>
        </div>
      </div>
    </RouteNavigation.Provider>
  );
}
