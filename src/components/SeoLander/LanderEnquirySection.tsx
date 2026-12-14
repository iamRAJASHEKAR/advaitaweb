import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { strings } from "../../comms/strings";
import { paths } from "../../routes/paths";
import {
  INVALID_MOBILE_MESSAGE,
  isValidIndianMobile,
  normalizePhone,
} from "../../lib/phone";
import { submitProjectInterest } from "../../lib/supabaseClient";

type LanderEnquirySectionProps = {
  /** Unique prefix for input ids (page/route id). */
  formId: string;
  titleId: string;
  title: string;
  body: string;
  whatsappUrl: string;
  landingH1: string;
  projectName: string;
  category?: string;
  product?: string;
};

export function LanderEnquirySection({
  formId,
  titleId,
  title,
  body,
  whatsappUrl,
  landingH1,
  projectName,
  category,
  product = "",
}: LanderEnquirySectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setSubmitted(false);
    setError("");
  }, [formId]);

  const handleEnquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const normalizedPhone = normalizePhone(phone);

    if (!isValidIndianMobile(normalizedPhone)) {
      setError(INVALID_MOBILE_MESSAGE);
      setIsSubmitting(false);
      return;
    }

    const composedMessage = [
      `Landing page: ${landingH1}`,
      city ? `City: ${city}` : null,
      message ? `Requirement: ${message}` : null,
      "Consent: Submitted enquiry — agreed to be contacted by phone, WhatsApp or email; Privacy Policy and Terms of Service acknowledged.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const result = await submitProjectInterest({
        name,
        phone: normalizedPhone,
        email: email || undefined,
        city: city || undefined,
        project_name: projectName,
        category: category ?? "",
        product,
        message: composedMessage || undefined,
        source_page: window.location.href,
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setSubmitted(true);
      e.currentTarget.reset();
    } catch {
      setError("Unable to submit enquiry. Please call or WhatsApp us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="ksl-enquiry-wrap" aria-labelledby={titleId}>
      <div className="shell section ksl-enquiry">
        <div className="ksl-enquiry__layout">
          <div className="ksl-enquiry__copy">
            <h2 id={titleId}>{title}</h2>
            <p>{body}</p>
            <p className="ksl-enquiry__contact">
              Prefer to talk now?{" "}
              <a href={`tel:${strings.header.phone}`}>{strings.header.phoneDisplay}</a>
              {" · "}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
          </div>

          <form className="ksl-enquiry-form" onSubmit={handleEnquirySubmit}>
            <div className="form-group form-group--float">
              <input
                id={`${formId}-name`}
                name="name"
                placeholder=" "
                required
                disabled={isSubmitting}
              />
              <label htmlFor={`${formId}-name`}>Your Name *</label>
            </div>
            <div className="form-group form-group--float">
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                placeholder=" "
                required
                disabled={isSubmitting}
              />
              <label htmlFor={`${formId}-phone`}>Mobile *</label>
            </div>
            <div className="form-group form-group--float">
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                placeholder=" "
                disabled={isSubmitting}
              />
              <label htmlFor={`${formId}-email`}>Email ID</label>
            </div>
            <div className="form-group form-group--float">
              <input
                id={`${formId}-city`}
                name="city"
                placeholder=" "
                disabled={isSubmitting}
              />
              <label htmlFor={`${formId}-city`}>Your City</label>
            </div>
            <div className="form-group form-group--float form-group--full form-group--textarea">
              <textarea
                id={`${formId}-message`}
                name="message"
                rows={2}
                placeholder=" "
                disabled={isSubmitting}
              />
              <label htmlFor={`${formId}-message`}>Tell us your requirement</label>
            </div>
            <p className="ksl-enquiry-form__notice">
              By submitting this enquiry, I agree that{" "}
              <strong>{strings.company.legalName}</strong> may contact me by phone, WhatsApp, or
              email about my business enquiry, and I have read the{" "}
              <Link to={paths.privacyPolicy} target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link to={paths.termsAndConditions} target="_blank" rel="noopener noreferrer">
                Terms of Service
              </Link>
              .
            </p>
            {error ? <p className="form-error">{error}</p> : null}
            {submitted ? (
              <p className="form-success-inline">{strings.forms.quoteSuccess}</p>
            ) : null}
            <div className="form-actions">
              <button type="submit" className="ksl-enquiry-form__submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
