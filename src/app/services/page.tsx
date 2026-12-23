import { InnerHead } from "@/components/channel";
import { ServicesSection } from "@/components/sections/services-section";
import { Faq } from "@/components/sections/process-section";
import { createMetadata } from "@/lib/seo";
export const metadata = createMetadata({
  title: "Услуги студии веб-разработки",
  description:
    "Создание сайта с нуля, редизайн и технические доработки. Что входит в работу и какие материалы вы получите.",
  path: "/services",
});
export default function ServicesPage() {
  return (
    <>
      <InnerHead
        label="Услуги"
        title={
          <>
            Разработка <span className="display-accent">сайтов</span>
          </>
        }
        description="От первого прототипа до новой функции на работающем сайте. Выберите задачу, с которой хотите начать."
      />
      <ServicesSection full />
      <div className="alternate">
        <Faq />
      </div>
    </>
  );
}
