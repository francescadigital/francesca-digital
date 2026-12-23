import Image from "next/image";
import Link from "@/components/layout/route-link";

import { Action } from "@/components/channel";
import type { ProjectImage, Project } from "@/data/projects/types";

const badges = {
  Concept: "Concept / учебный проект",
  "Studio project": "Проект студии",
  "Client project": "Клиентский проект",
};

export function ProjectBadge({ kind }: Pick<Project, "kind">) {
  return <b>{badges[kind]}</b>;
}

export function ProjectArt({ cover }: { cover: ProjectImage }) {
  return (
    <div className="art">
      <Image {...cover} alt={cover.alt} unoptimized />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;
  return (
    <article aria-labelledby={project.slug}>
      <Link className="screen" href={href}>
        <span className="visually-hidden">Открыть {project.title}. </span>
        <ProjectArt cover={project.cover} />
      </Link>
      <div>
        <ProjectBadge kind={project.kind} />
        <h2 id={project.slug}>{project.title}</h2>
        <p>{project.question}</p>
        <p className="project-category">{project.category}</p>
        <Action href={href} className="more">
          Смотреть проект
        </Action>
      </div>
    </article>
  );
}
