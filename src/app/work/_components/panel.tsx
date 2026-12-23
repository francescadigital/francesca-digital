"use client";

import Link from "@/components/layout/route-link";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

import { ProjectArt, ProjectBadge } from "@/components/cards/project-card";
import { Action, Garland, Icon } from "@/components/channel";
import type { Channel } from "@/data/projects/types";

import styles from "./panel.module.css";

export function Panel({ channels }: { channels: Channel[] }) {
  const count = channels.length;
  const [index, select] = useState(Math.floor(count / 2));
  const [switched, setSwitched] = useState(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const start = useRef<{ x: number; y: number } | null>(null);

  const current = channels[index];
  const fraction = count > 1 ? index / (count - 1) : 0.5;

  function tune(target: number, focus = false) {
    const next = (target + count) % count;
    if (next !== index) {
      select(next);
      setSwitched(true);
    }
    if (focus) buttons.current[next]?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (
      count < 2 ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      tune(index + (event.key === "ArrowLeft" ? -1 : 1), true);
    }
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    start.current =
      event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.touches.length || count < 2) return;
    const touch = event.changedTouches[0];
    const distance = touch.clientX - origin.x;
    if (
      Math.abs(distance) > 55 &&
      Math.abs(distance) > Math.abs(touch.clientY - origin.y)
    ) {
      tune(index + (distance < 0 ? 1 : -1));
    }
  }

  return (
    <div
      className="desk"
      id="panel"
      role="group"
      aria-label="Переключение проектов"
      onKeyDown={onKeyDown}
    >
      <div className="monitor">
        <Garland count={12} />
        <div className={switched ? "switched" : undefined}>
          <Link
            key={current.slug}
            className={`screen ${styles.screen}`}
            href={`/work/${current.slug}`}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchCancel={() => {
              start.current = null;
            }}
          >
            <span className="visually-hidden">Открыть {current.title}. </span>
            <ProjectArt cover={current.cover} />
          </Link>
        </div>

        {count > 1 && (
          <div className={`control ${styles.controls}`}>
            <button
              type="button"
              aria-label="Предыдущий проект"
              data-step="-1"
              onClick={() => tune(index - 1)}
            >
              <Icon name="left" />
            </button>
            <div className="scale" aria-hidden="true">
              <i style={{ left: `${5 + fraction * 90}%` }} />
            </div>
            <button
              type="button"
              aria-label="Следующий проект"
              data-step="1"
              onClick={() => tune(index + 1)}
            >
              <Icon name="right" />
            </button>
            <button
              className="knob"
              type="button"
              aria-label="Повернуть регулятор к следующему проекту"
              data-step="1"
              style={{ "--deg": `${fraction * 140 - 70}deg` } as CSSProperties}
              onClick={() => tune(index + 1)}
            />
          </div>
        )}
      </div>

      <div className="tune">
        <div className={styles.info} aria-live="polite" aria-atomic="true">
          {channels.map((project, i) => (
            <div
              key={project.slug}
              style={{ visibility: index === i ? "visible" : "hidden" }}
            >
              <ProjectBadge kind={project.kind} />
              <h3>{project.title}</h3>
              <p>{project.question}</p>
              <Action href={`/work/${project.slug}`} className="more">
                Открыть проект
              </Action>
            </div>
          ))}
        </div>
        {count > 1 && (
          <>
            <div
              className={`channels ${styles.controls}`}
              role="group"
              aria-label="Выбрать проект"
            >
              {channels.map(({ slug, channel }, i) => (
                <button
                  key={slug}
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  data-channel={i}
                  type="button"
                  aria-pressed={index === i}
                  onClick={() => tune(i)}
                >
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {channel}
                  <i aria-hidden="true" />
                </button>
              ))}
            </div>
            <noscript>
              <div className={styles.fallback}>
                {channels.map(({ slug, title }) => (
                  <Link key={slug} href={`/work/${slug}`}>
                    {title}
                  </Link>
                ))}
              </div>
            </noscript>
          </>
        )}
      </div>
    </div>
  );
}
