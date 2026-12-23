import { Icon, Label, Mark } from "../channel";
import styles from "./principles-section.module.css";

const principles = [
  {
    title: "Открываем рабочую версию",
    description:
      "Смотрите страницы в браузере, в том числе на телефоне. Пройдите путь посетителя и обсудите правки до публикации.",
  },
  {
    title: "Проверяем на отдельной копии",
    description:
      "Тестируем обновления отдельно от действующего сайта. Вместе выбираем момент запуска и заранее продумываем возврат к прежней версии.",
  },
  {
    title: "Передаём проект вам",
    description:
      "Вы получаете исходный код, доступы и инструкции. Так сайт можно обновлять самостоятельно или передать своей команде.",
  },
];

export function PrinciplesSection() {
  return (
    <section
      className={`alternate block ${styles.section}`}
      aria-labelledby="principles-title"
      id="principles"
    >
      <div className={styles.header}>
        <Label>Принципы</Label>
        <h2 id="principles-title">Вы видите сайт до запуска</h2>
      </div>
      <div className={styles.layout}>
        <div className={styles.preview} aria-hidden="true">
          <div className={styles.grid} />
          <div className={styles.backplane} />
          <div className={styles.window}>
            <div className={styles.bar}>
              <i />
              <i />
              <i />
            </div>
            <div className={styles.page}>
              <Mark />
              <span className={styles.lines} />
              <span className={styles.thumbnail} />
              <span className={styles.action} />
            </div>
          </div>
          <div className={styles.phone}>
            <div className={styles.phoneScreen}>
              <Mark />
              <span className={styles.lines} />
              <span className={styles.thumbnail} />
              <span className={styles.action} />
            </div>
          </div>
          <div className={styles.beam} />
          <div className={styles.lights}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <ul className={styles.checks} role="list">
          {principles.map(({ title, description }) => (
            <li key={title}>
              <span className={styles.node} aria-hidden="true">
                <Icon name="right" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
