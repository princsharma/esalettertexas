export const SURVEY_BASE_URL = "https://survey.myesatherapist.com/v1";
export const DEFAULT_SURVEY_STATE = "Texas";
export const TEXAS_SURVEY_URL = `${SURVEY_BASE_URL}?state=${DEFAULT_SURVEY_STATE}`;

export type SurveyRegisterFields = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  state?: string;
};

export type EvaluationLead = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stateName: string;
};

export type EvaluationErrors = Partial<
  Record<"firstName" | "lastName" | "email" | "phone" | "state" | "terms", string>
>;

const NAME_PATTERN = /^[a-zA-Z'\-\s]+$/;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
export const NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 100;

export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function validateEvaluationLead(
  lead: EvaluationLead,
  termsAccepted: boolean,
): EvaluationErrors {
  const errors: EvaluationErrors = {};
  const firstName = lead.firstName.trim();
  const lastName = lead.lastName.trim();
  const email = lead.email.trim();
  const stateName = lead.stateName.trim();

  if (!firstName || !NAME_PATTERN.test(firstName) || firstName.length > NAME_MAX_LENGTH) {
    errors.firstName = "Please enter a valid first name.";
  }
  if (!lastName || !NAME_PATTERN.test(lastName) || lastName.length > NAME_MAX_LENGTH) {
    errors.lastName = "Please enter a valid last name.";
  }
  if (!email || !EMAIL_PATTERN.test(email) || email.length > EMAIL_MAX_LENGTH) {
    errors.email = "Enter a valid email address.";
  }

  const phoneDigits = lead.phone.replace(/\D/g, "");
  if (!lead.phone.trim() || phoneDigits.length === 0) {
    errors.phone = "Please enter your phone number.";
  } else if (phoneDigits.length !== 10 || /[a-zA-Z]/.test(lead.phone)) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (!stateName) {
    errors.state = "Please enter your state of residence.";
  }

  if (!termsAccepted) {
    errors.terms = "You must accept the Terms and Conditions.";
  }

  return errors;
}

export function surveyRegisterUrl(fields: SurveyRegisterFields = {}): string {
  const params = new URLSearchParams();
  const add = (key: string, value?: string) => {
    const trimmed = value?.trim();
    if (trimmed) params.set(key, trimmed);
  };
  add("firstName", fields.firstName);
  add("lastName", fields.lastName);
  add("email", fields.email);
  const phone = fields.phone?.replace(/\D/g, "");
  if (phone) params.set("phone", phone);
  add("state", fields.state || DEFAULT_SURVEY_STATE);
  const query = params.toString();
  return query ? `${SURVEY_BASE_URL}?${query}` : TEXAS_SURVEY_URL;
}
