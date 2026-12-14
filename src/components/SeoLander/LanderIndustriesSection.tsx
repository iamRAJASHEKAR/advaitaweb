type LanderIndustriesSectionProps = {
  titleId: string;
  title: string;
  body?: string;
  industries: readonly string[];
};

export function LanderIndustriesSection({
  titleId,
  title,
  body,
  industries,
}: LanderIndustriesSectionProps) {
  return (
    <section className="shell section industries-section" aria-labelledby={titleId}>
      <div className="section__header">
        <div>
          <p className="eyebrow">Industries served</p>
          <h2 id={titleId} className="section__title">
            {title}
          </h2>
          {body ? <p className="section__body">{body}</p> : null}
        </div>
      </div>
      <div className="grid grid--industry">
        {industries.map((name) => (
          <div key={name} className="industry-badge">
            <p className="industry-name">{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
