"use client";

import { useEffect, useRef } from "react";

import { processSteps } from "@/data/process";
import { OpticalScene } from "./optical-scene";
import styles from "./approach.module.css";

const stepId = (index: number) => `approach-${index + 1}`;

export function ApproachSequence() {
  const sequence = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sequence.current;
    const instrument = stage.current;
    if (!section || !instrument || !steps.current || !navigation.current)
      return;
    const rows = Array.from(steps.current.children);
    const links = Array.from(navigation.current.querySelectorAll("a"));
    const canAnimate = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 500px)",
    );
    let active = -1;
    let visible = false;
    let frame = 0;

    function update() {
      frame = 0;
      if (!section || !instrument) return;

      // The same reading line selects the stage in either scroll direction.
      // On phones it lies below the instrument, where the text is visible.
      const height = window.innerHeight;
      const stickyTop = parseFloat(getComputedStyle(instrument).top) || 0;
      const readingLine = window.matchMedia("(max-width: 760px)").matches
        ? Math.min(height * 0.72, stickyTop + instrument.offsetHeight + 55)
        : Math.max(
            228,
            Math.min(height * 0.31, stickyTop + instrument.offsetHeight * 0.72),
          );
      let index = 0;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i].getBoundingClientRect().top > readingLine) break;
        index = i;
      }

      if (index !== active) {
        rows[active]?.removeAttribute("data-current");
        links[active]?.removeAttribute("aria-current");
        rows[index].setAttribute("data-current", "");
        links[index].setAttribute("aria-current", "step");
        section.dataset.phase = String(index + 1);
        active = index;
      }
    }

    function schedule() {
      if (visible && canAnimate.matches && !frame)
        frame = requestAnimationFrame(update);
    }

    function configure() {
      if (canAnimate.matches) {
        section?.setAttribute("data-motion", "");
        schedule();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        section?.removeAttribute("data-motion");
        section?.removeAttribute("data-phase");
        rows[active]?.removeAttribute("data-current");
        links[active]?.removeAttribute("aria-current");
        active = -1;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(section);
    const resize = new ResizeObserver(schedule);
    resize.observe(instrument);
    resize.observe(section);
    canAnimate.addEventListener("change", configure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    configure();

    return () => {
      observer.disconnect();
      resize.disconnect();
      canAnimate.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.sequence} ref={sequence}>
      <div className={styles.stage} ref={stage}>
        <div className={styles.surface}>
          <OpticalScene />
        </div>
        <nav
          className={styles.index}
          aria-label="Этапы работы"
          ref={navigation}
        >
          {processSteps.map(([title], index) => (
            <a href={`#${stepId(index)}`} key={title}>
              {String(index + 1).padStart(2, "0")}
              <span className="visually-hidden">. {title}</span>
            </a>
          ))}
        </nav>
      </div>
      <ol className={styles.steps} role="list" ref={steps}>
        {processSteps.map(([title, description], index) => (
          <li
            id={stepId(index)}
            tabIndex={-1}
            key={title}
            className={styles.step}
          >
            <div className={styles.copy}>
              <span aria-hidden="true" className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
