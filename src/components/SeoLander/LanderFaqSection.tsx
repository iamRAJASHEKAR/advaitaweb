import "./LanderFaqSection.css";

type LanderFaq = {
  question: string;
  answer: string;
};

type LanderFaqSectionProps = {
  titleId: string;
  title: string;
  faqs: readonly LanderFaq[];
};

export function LanderFaqSection({ titleId, title, faqs }: LanderFaqSectionProps) {
  return (
    <section className="shell section ksl-faq-section" aria-labelledby={titleId}>
      <div className="section__header">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 id={titleId} className="section__title">
            {title}
          </h2>
        </div>
      </div>
      <div className="ksl-faq__list">
        {faqs.map((faq) => (
          <details key={faq.question} className="ksl-faq__item">
            <summary className="ksl-faq__question">{faq.question}</summary>
            <p className="ksl-faq__answer">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
