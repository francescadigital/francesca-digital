import Link from "@/components/layout/route-link";
import type { Service } from "@/data/services/types";
import { Action, Icon } from "../channel";
export function ServiceCard({
  service,
  index,
  full,
}: {
  service: Service;
  index: number;
  full: boolean;
}) {
  const { id, title, summary, description, deliverables } = service;
  return full ? (
    <article className="service full" id={id} tabIndex={-1}>
      <b>0{index + 1}</b>
      <h2>{title}</h2>
      <div>
        <p>{summary}</p>
        <p>{description}</p>
        <h3>Что вы получите</h3>
        <p>{deliverables}</p>
        <Action className="more" href={`/contact?service=${id}`}>
          Обсудить задачу
        </Action>
      </div>
    </article>
  ) : (
    <Link className="service" href={`/services#${id}`}>
      <b>0{index + 1}</b>
      <h3>{title}</h3>
      <p>{summary}</p>
      <span className="round">
        <Icon name="arrow" />
      </span>
    </Link>
  );
}
