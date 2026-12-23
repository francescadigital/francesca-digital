import { notFound } from "next/navigation";

import { ProjectBadge } from "@/components/cards/project-card";
import { Action, Label } from "@/components/channel";
import { publishedProjects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

import { Capture } from "./capture";
import styles from "./case.module.css";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = publishedProjects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: ProjectPageProps) {
  const project = await getProject(props);
  return createMetadata({
    title:
      project.kind === "Concept" ? `${project.title} · Concept` : project.title,
    description: project.description,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage(props: ProjectPageProps) {
  const project = await getProject(props);
  const next =
    publishedProjects[
      (publishedProjects.indexOf(project) + 1) % publishedProjects.length
    ];
  return (
    <article>
      <section className={`detail channel-ground block ${styles.intro}`}>
        <Action href="/work" className="more">
          Все проекты
        </Action>
        <div className={styles.lead}>
          <div>
            <ProjectBadge kind={project.kind} />
            <h1>{project.title}</h1>
            <p>{project.category}</p>
            {project.kind === "Concept" && (
              <div className={styles.scope}>{project.scope}</div>
            )}
          </div>
          <Capture image={project.cover} preload />
        </div>
      </section>
      <section className={`alternate block ${styles.context}`}>
        <div>
          <Label>Задача</Label>
          <h2>{project.question}</h2>
        </div>
        <div>
          <p>{project.task}</p>
          <p>{project.direction}</p>
        </div>
      </section>
      <section className="block">
        <div className={styles.feature}>
          <div>
            <Label>На компьютере</Label>
            <h2>{project.feature.title}</h2>
          </div>
          <p>{project.feature.text}</p>
        </div>
        <div className={styles.spread}>
          <Capture image={project.feature.image} />
        </div>
      </section>
      <section className={`alternate block ${styles.mobile}`}>
        <div>
          <Label>На телефоне</Label>
          <h2>{project.mobile.title}</h2>
          <p>{project.mobile.text}</p>
        </div>
        <div className={styles.phones}>
          {project.mobile.images.map((image) => (
            <Capture key={image.src} image={image} />
          ))}
        </div>
      </section>
      {project.outcome && (
        <section className="story block">
          <h2>Результат</h2>
          <p>{project.outcome}</p>
        </section>
      )}
      {project !== next && (
        <section className="next block">
          <Label>Следующий проект</Label>
          <Action href={`/work/${next.slug}`} className="more">
            {next.title}
          </Action>
        </section>
      )}
    </article>
  );
}
