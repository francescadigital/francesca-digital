import { ProjectCard } from "@/components/cards/project-card";
import { Action, InnerHead } from "@/components/channel";
import { publishedProjects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

const hasProjects = publishedProjects.length > 0;
const onlyConcepts = publishedProjects.every(({ kind }) => kind === "Concept");
const intro =
  onlyConcepts && publishedProjects.length === 3
    ? "Три учебных концепта — личный бюджет, витрина кофе и сайт архитектурного бюро."
    : "В каждом проекте разбираем задачу посетителя сайта и показываем решение для телефона.";

export const metadata = createMetadata({
  title: "Портфолио",
  description: hasProjects
    ? `${onlyConcepts ? "Учебные проекты" : "Проекты"} Francesca Digital. ${publishedProjects.map(({ title }) => title).join(", ")}.`
    : "Готовим материалы о проектах Francesca Digital.",
  path: "/work",
  noIndex: !hasProjects,
});

export default function WorkPage() {
  return (
    <>
      <InnerHead
        label="Портфолио"
        title="Проекты"
        description={
          hasProjects
            ? intro
            : "Готовим материалы о проектах. Пока можно посмотреть услуги студии."
        }
      />
      <section className="gallery block" aria-label="Список проектов">
        {hasProjects ? (
          publishedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))
        ) : (
          <Action href="/services" className="more">
            Все услуги
          </Action>
        )}
      </section>
    </>
  );
}
