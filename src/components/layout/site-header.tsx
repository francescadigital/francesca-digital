import { Garland } from "../channel";
import { Brand, NavigationLinks } from "./navigation";
import { MobileNavigation } from "./mobile-navigation";
import { ThemeControls } from "./theme-controls";

export function SiteHeader() {
  return (
    <header id="top">
      <Brand />
      <nav aria-label="Основная навигация">
        <NavigationLinks />
      </nav>
      <div className="tools">
        <ThemeControls />
        <MobileNavigation />
      </div>
      <Garland />
    </header>
  );
}
