import { ServiceCard } from "../cards/service-card";
import { Action, SectionTitle } from "../channel";
import { services } from "@/data/services";
export function ServicesSection({ full = false }: { full?: boolean }) {
  return (
    <section className="services block" id="services">
      {!full && (
        <SectionTitle
          label="Услуги"
          title={
            <>
              Что нужно <span className="display-accent">сайту?</span>
            </>
          }
        >
          <Action className="more" href="/services">
            Все услуги
          </Action>
        </SectionTitle>
      )}
      {services.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          index={index}
          full={full}
        />
      ))}
    </section>
  );
}
