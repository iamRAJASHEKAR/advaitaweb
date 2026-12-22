import { Link } from "react-router-dom";
import { strings } from "../../comms/strings";
import { paths } from "../../routes/paths";
import "./FormLeadConsent.css";

type FormLeadConsentProps = {
  disabled?: boolean;
  className?: string;
};

/** Consent is implied by submitting; the notice is shown without a checkbox. */
export function FormLeadConsent({ className = "form-consent" }: FormLeadConsentProps) {
  const { forms } = strings;
  return (
    <p className={className}>
      <input type="hidden" name="consent" value="yes" />
      {forms.consentBeforeLink}{" "}
      <Link to={paths.termsAndConditions} target="_blank" rel="noopener noreferrer">
        {forms.consentTermsLink}
      </Link>{" "}
      of <strong>{forms.consentCompany}</strong> {forms.consentAfterCompany}
    </p>
  );
}
