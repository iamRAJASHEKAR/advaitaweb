/** Strip common formatting from phone input. */
export function normalizePhone(value: string): string {
  return value.replace(/[()\s-]/g, "");
}

/** Indian mobile: optional +91/91 prefix, then 10 digits starting 6–9. */
const INDIAN_MOBILE_REGEX = /^(?:\+91|91)?[6-9]\d{9}$/;

export function isValidIndianMobile(value: string): boolean {
  return INDIAN_MOBILE_REGEX.test(normalizePhone(value));
}

export const INVALID_MOBILE_MESSAGE = "Enter a valid 10-digit mobile number.";
