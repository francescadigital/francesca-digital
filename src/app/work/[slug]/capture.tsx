"use client";

import Image from "next/image";
import { useRef } from "react";
import { Icon } from "@/components/channel";
import type { ProjectImage } from "@/data/projects/types";
import styles from "./case.module.css";

export function Capture({
  image,
  preload = false,
}: {
  image: ProjectImage;
  preload?: boolean;
}) {
  const viewer = useRef<HTMLDialogElement>(null);

  return (
    <>
      <a
        className={styles.capture}
        href={image.src}
        aria-label={`Увеличить снимок. ${image.alt}`}
        onClick={(event) => {
          if (
            event.button ||
            event.ctrlKey ||
            event.metaKey ||
            event.altKey ||
            event.shiftKey ||
            !viewer.current?.showModal
          )
            return;
          event.preventDefault();
          viewer.current.showModal();
        }}
      >
        <Image {...image} alt={image.alt} unoptimized preload={preload} />
        <span aria-hidden="true">
          <Icon name="plus" />
        </span>
      </a>
      <dialog
        className={styles.viewer}
        ref={viewer}
        aria-label={image.alt}
        onClick={(event) => {
          if (event.target === viewer.current) viewer.current.close();
        }}
      >
        <div className={styles.tools}>
          <a href={image.src}>
            Открыть оригинал <Icon name="arrow" />
          </a>
          <button
            type="button"
            aria-label="Закрыть снимок"
            onClick={() => viewer.current?.close()}
          >
            <Icon name="plus" />
          </button>
        </div>
        <Image {...image} alt={image.alt} unoptimized />
      </dialog>
    </>
  );
}
