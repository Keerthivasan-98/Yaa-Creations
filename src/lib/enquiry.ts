// Validation shared by the browser form and the API route.
export type Enquiry = { name: string; email: string; phone: string; company: string; service: string; budget: string; message: string };
export const emptyEnquiry: Enquiry = { name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' };
export const budgets = ['Not sure yet', 'Under US$5,000', 'US$5,000 – 20,000', 'US$20,000 – 50,000', 'Over US$50,000'];

export function validate(v: Enquiry): Partial<Record<keyof Enquiry, string>> {
  const e: Partial<Record<keyof Enquiry, string>> = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name.';
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '').length;
  if (!/^[+()\d\s.-]+$/.test(v.phone.trim()) || digits < 7 || digits > 15) e.phone = 'Enter a valid phone number.';
  if (v.company.trim().length < 2) e.company = 'Enter your company name.';
  if (!v.service) e.service = 'Choose a service.';
  if (v.message.trim().length < 20) e.message = 'Describe your project in at least 20 characters.';
  if (v.message.length > 5000) e.message = 'Keep the description under 5,000 characters.';
  return e;
}
