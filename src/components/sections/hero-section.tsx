import Link from "@/components/layout/route-link";
import { services } from "@/data/services";
import { Action, BeaconScene, Icon, Label, Mark } from "../channel";

export function HeroSection() {
  return (
    <>
      <section className="hero channel-ground">
        <BeaconScene />
        <div className="intro">
          <Label>Студия веб-разработки</Label>
          <h1 translate="no" aria-label="Francesca Digital">
            <span className="wordmark">FRANCESCA</span>D
            <span className="letter">
              I<Mark beams={false} />
            </span>
            GITAL
          </h1>
          <p>
            Создаём сайты с нуля, меняем дизайн и развиваем действующие
            веб-проекты.
          </p>
          <div className="actions">
            <Action href="/contact">Обсудить проект</Action>
            <a href="#console" className="more">
              <span>Смотреть</span> проекты
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <div className="rail">
        {services.map((service, index) => (
          <Link key={service.id} href={`/services#${service.id}`}>
            <b>0{index + 1}</b>
            {service.title}
            <Icon name="arrow" />
          </Link>
        ))}
      </div>
    </>
  );
}
