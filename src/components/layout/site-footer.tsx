import Link from "@/components/layout/route-link";
import { Brand, NavigationLinks } from "./navigation";
import { ContactCtaSection } from "../sections/contact-cta-section";
import { Garland } from "../channel";
export function SiteFooter() {
  return (
    <footer>
      <div className="end">
        <Garland />
        <ContactCtaSection />
        <div className="coast" aria-hidden="true" />
      </div>
      <div className="bottom">
        <Brand />
        <nav aria-label="Навигация в подвале">
          <NavigationLinks />
          <Link href="/privacy">Конфиденциальность</Link>
        </nav>
        <a href="#top">Наверх ↑</a>
      </div>
    </footer>
  );
}
