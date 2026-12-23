import { Action, Label } from "@/components/channel";
export default function NotFound() {
  return (
    <section className="missing block">
      <Label>Ошибка 404</Label>
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или выберите раздел в меню.</p>
      <Action href="/">На главную</Action>
    </section>
  );
}
