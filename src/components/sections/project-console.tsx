import { Panel } from "@/app/work/_components/panel";
import { Action, SectionTitle } from "@/components/channel";
import { publishedProjects } from "@/data/projects";

// Keep drafts and long project descriptions out of the interactive panel.
const channels = publishedProjects.map(
  ({ slug, title, channel, cover, kind, question }) => ({
    slug,
    title,
    channel,
    cover,
    kind,
    question,
  }),
);

export function ProjectConsole() {
  if (!channels.length) return null;
  return (
    <section
      id="console"
      className="alternate block"
      tabIndex={-1}
      aria-label="Пульт проектов"
    >
      <SectionTitle label="Портфолио" title="Пульт проектов">
        <Action className="more" href="/work">
          Все проекты
        </Action>
      </SectionTitle>
      <Panel channels={channels} />
    </section>
  );
}
