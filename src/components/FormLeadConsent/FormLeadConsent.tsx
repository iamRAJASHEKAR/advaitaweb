/**
 * Consent is accepted by default on enquiry submit.
 * Checkbox UI is intentionally not shown.
 */
export function FormLeadConsent(_props?: { disabled?: boolean }) {
  return <input type="hidden" name="consent" value="yes" />;
}
