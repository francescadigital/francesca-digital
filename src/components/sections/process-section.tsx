import { questions } from "@/data/process";
import { Icon, Label } from "../channel";
import { PrinciplesSection } from "./principles-section";
import { ApproachSequence } from "./approach/approach-sequence";
import styles from "./approach/approach.module.css";
import faq from "./faq.module.css";

export function ProcessSection() {
  return (
    <>
      <section
        className={`block ${styles.approach}`}
        id="process"
        tabIndex={-1}
        aria-labelledby="approach-title"
      >
        <div className={styles.heading}>
          <Label>Подход</Label>
          <h2 id="approach-title">
            Как строим <span className="display-accent">работу</span>
          </h2>
        </div>
        <ApproachSequence />
      </section>
      <PrinciplesSection />
    </>
  );
}
export function Faq() {
  return (
    <section
      className={`faq block ${faq.section}`}
      aria-labelledby="questions-title"
      id="questions"
    >
      <div>
        <Label>Вопросы</Label>
        <h2 id="questions-title">До старта</h2>
      </div>
      <div>
        {questions.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary>
              {question}
              <Icon name="plus" />
            </summary>
            <div className={faq.answer}>
              <p>{answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
