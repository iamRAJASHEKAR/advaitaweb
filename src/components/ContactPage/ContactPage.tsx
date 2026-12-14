import "../PrivacyPolicyPage/PrivacyPolicyPage.css";
import "./ContactPage.css";
import { Link } from "react-router-dom";
import { strings } from "../../comms/strings";
import { paths } from "../../routes/paths";
import { CompanyFactsheet } from "../CompanyFactsheet/CompanyFactsheet";
import { GetDirectionsLink } from "../GetDirectionsLink/GetDirectionsLink";
import { ContactForm } from "../Forms/ContactForm";
import { buildWhatsAppUrl } from "../../lib/whatsapp";

export function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl("your products");

  return (
    <section className="shell contact-page" id="contact-us">
      <div className="contact-page__inner">
        <header className="contact-page__intro">
          <h1 className="contact-page__title">{strings.nav.contactUs}</h1>
          <p className="contact-page__lead">{strings.contactPage.intro1}</p>
          <p className="contact-page__lead">{strings.contactPage.intro2}</p>
          <p className="contact-page__tagline">
            <strong>{strings.contactPage.tagline}</strong>
          </p>
        </header>

        <section className="contact-page__form-section" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">{strings.contactPage.formHeading}</h2>
          <p className="contact-page__lead">{strings.contactPage.formBody}</p>
          <ContactForm />
          <div className="contact-page__actions contact-page__actions--secondary">
            <a
              className="btn btn--whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {strings.closing.whatsappCta}
            </a>
          </div>
        </section>

        <section className="contact-page__visit" aria-labelledby="visit-us-heading">
          <h2 id="visit-us-heading">Visit us</h2>
          <div className="contact-page__visit-grid">
            <div className="contact-page__details">
              <div className="contact-page__detail">
                <span className="contact-page__detail-label">Company</span>
                <p className="contact-page__detail-value">
                  <strong>{strings.company.legalName}</strong>
                </p>
                <p className="contact-page__detail-meta">CEO: {strings.companyProfile.companyCeo}</p>
              </div>

              <div className="contact-page__detail">
                <span className="contact-page__detail-label">Address</span>
                <p className="contact-page__detail-value">{strings.header.location}</p>
              </div>

              <div className="contact-page__detail">
                <span className="contact-page__detail-label">Phone</span>
                <p className="contact-page__detail-value">
                  <a href={`tel:${strings.header.phone}`}>{strings.header.phoneDisplay}</a>
                </p>
              </div>

              <div className="contact-page__detail">
                <span className="contact-page__detail-label">Email</span>
                <p className="contact-page__detail-value">
                  <a href={`mailto:${strings.header.mail}`}>{strings.header.mail}</a>
                </p>
              </div>

              <div className="contact-page__detail">
                <span className="contact-page__detail-label">
                  {strings.contactPage.businessHoursHeading.replace(/:$/, "")}
                </span>
                <p className="contact-page__detail-value">{strings.contactPage.businessHoursBody}</p>
              </div>

              <div className="contact-page__detail">
                <span className="contact-page__detail-label">
                  {strings.businessOverview.serviceAreaHeading}
                </span>
                <p className="contact-page__detail-value">{strings.company.serviceArea}</p>
              </div>

              <GetDirectionsLink variant="page" className="contact-page__directions" />
            </div>

            <div className="contact-page__map">
              <iframe
                className="contact-page__map-frame"
                title={`Map showing ${strings.company.legalName}`}
                src={strings.header.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="contact-page__factsheet" aria-labelledby="company-profile-heading">
          <h2 id="company-profile-heading" className="visually-hidden">
            Company profile
          </h2>
          <CompanyFactsheet variant="compact" />
          <p className="contact-page__profile-link">
            <Link to={paths.about}>View full company profile</Link>
          </p>
        </section>
      </div>
    </section>
  );
}
