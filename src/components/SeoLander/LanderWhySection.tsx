type LanderWhyItem = {
  title: string;
  description: string;
};

type LanderWhySectionProps = {
  titleId: string;
  title: string;
  items: readonly LanderWhyItem[];
};

export function LanderWhySection({ titleId, title, items }: LanderWhySectionProps) {
  return (
    <section className="shell section section--alt" aria-labelledby={titleId}>
      <div className="section__header">
        <div>
          <p className="eyebrow">Why Advaita Hygiene Solutions</p>
          <h2 id={titleId} className="section__title">
            {title}
          </h2>
        </div>
      </div>
      <div className="grid grid--2">
        {items.map((item) => (
          <article key={item.title} className="card card--differentiator">
            <h3 className="diff-title">{item.title}</h3>
            <p className="diff-description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
