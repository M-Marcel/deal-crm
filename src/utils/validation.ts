import type { FormData, DealFormData } from '@/types';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export const validateDealForm = (formData: FormData): ValidationResult => {
  const errors: ValidationError[] = [];

  if (!formData.title.trim()) {
    errors.push({ field: 'title', message: 'Deal title is required' });
  } else if (formData.title.trim().length < 3) {
    errors.push({ field: 'title', message: 'Deal title must be at least 3 characters long' });
  }

  if (!formData.company.trim()) {
    errors.push({ field: 'company', message: 'Company name is required' });
  } else if (formData.company.trim().length < 2) {
    errors.push({ field: 'company', message: 'Company name must be at least 2 characters long' });
  }

  const value = parseFloat(formData.value);
  if (!formData.value || isNaN(value)) {
    errors.push({ field: 'value', message: 'Deal value is required and must be a number' });
  } else if (value <= 0) {
    errors.push({ field: 'value', message: 'Deal value must be greater than 0' });
  }

  if (formData.contact.trim() && formData.contact.trim().length < 2) {
    errors.push({ field: 'contact', message: 'Contact name must be at least 2 characters long' });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const sanitizeFormData = (formData: FormData): DealFormData => {
  return {
    title: formData.title.trim(),
    company: formData.company.trim(),
    value: parseFloat(formData.value),
    contact: formData.contact.trim()
  };
};