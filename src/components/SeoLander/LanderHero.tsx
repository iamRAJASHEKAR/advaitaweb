import type { ReactNode } from "react";
import { strings } from "../../comms/strings";

type LanderHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  whatsappUrl: string;
  onEnquire: () => void;
  media: ReactNode;
};

export function LanderHero({
  eyebrow,
  title,
  intro,
  whatsappUrl,
  onEnquire,
  media,
}: LanderHeroProps) {
  return (
    <div className="shell">
      <header className="ksl-hero">
        <div className="ksl-hero__content">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="ksl-hero__title">{title}</h1>
          <p className="ksl-hero__intro">{intro}</p>
          <div className="ksl-hero__cta">
            <button type="button" className="btn btn--primary btn--lg" onClick={onEnquire}>
              Request a Quotation
            </button>
            <a
              className="btn btn--whatsapp btn--lg"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Enquiry
            </a>
            <a className="btn btn--outline btn--lg" href={`tel:${strings.header.phone}`}>
              Call {strings.header.phoneDisplay}
            </a>
          </div>
        </div>
        {media}
      </header>
    </div>
  );
}
