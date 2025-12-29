export type ValidationResult = {
  valid: boolean;
  errors: Record<string, string>;
};

export const isRequired = (val: any) => {
  return val !== null && val !== undefined && String(val).trim() !== "";
};

export const isPhone = (val: string) => {
  if (!val) return false;
  // basic international / local phone relaxed check
  const cleaned = val.replace(/[^0-9+]/g, "");
  return cleaned.length >= 7 && cleaned.length <= 15;
};

export const isEmail = (val: string) => {
  if (!val) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
};

export const validateRegistration = (form: Record<string, any>): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!isRequired(form.fullName)) errors.fullName = "Full name is required";
  if (!isRequired(form.phone) || !isPhone(form.phone)) errors.phone = "Valid phone is required";
  if (form.email && !isEmail(form.email)) errors.email = "Enter a valid email";
  if (!isRequired(form.vehicleType)) errors.vehicleType = "Vehicle type is required";
  if (!isRequired(form.vehicleNumber)) errors.vehicleNumber = "Vehicle number is required";

  // documents check (basic)
  if (!form.panCard || !form.panCard.uri) errors.panCard = "PAN card is required";
  if (!form.aadhaarCard || !form.aadhaarCard.uri) errors.aadhaarCard = "Aadhaar card is required";

  return { valid: Object.keys(errors).length === 0, errors };
};
