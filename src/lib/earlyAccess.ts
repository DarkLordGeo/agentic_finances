export interface FormState {
  name: string;
  email: string;
  company: string;
  size: string;
  need: string;
}
export type FormErrors = Partial<Record<keyof FormState, string>>;

export const emptyForm: FormState = { name: "", email: "", company: "", size: "", need: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: FormState): FormErrors {
  const e: FormErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!emailPattern.test(v.email.trim())) e.email = "Enter a valid work email, like dana@company.com.";
  if (v.company.trim().length < 2) e.company = "Enter your company name.";
  if (!v.size) e.size = "Choose your company size.";
  return e;
}

