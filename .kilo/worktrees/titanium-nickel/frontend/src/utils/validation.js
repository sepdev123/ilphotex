/**
 * ILPHOTEX Form Validation Rules
 * Comprehensive validation for all forms
 */

export const validationRules = {
  // Required field
  required: (fieldName) => ({
    required: `${fieldName} is required`,
  }),

  // Email validation
  email: {
    required: 'Email address is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Please enter a valid email address',
    },
  },

  // Phone validation (Rwanda format + international)
  phone: {
    required: 'Phone number is required',
    pattern: {
      value: /^(\+?250|0)?[7][0-9]{8}$/,
      message: 'Please enter a valid Rwanda phone number (e.g., 0788123456)',
    },
  },

  // Password validation (min 8 chars, uppercase, lowercase, number)
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: 'Password must contain uppercase, lowercase, and a number',
    },
  },

  // Confirm password
  confirmPassword: (getPasswordValue) => ({
    required: 'Please confirm your password',
    validate: (value) =>
      value === getPasswordValue() || 'Passwords do not match',
  }),

  // Name validation
  name: {
    required: 'Full name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters',
    },
    maxLength: {
      value: 50,
      message: 'Name must not exceed 50 characters',
    },
    pattern: {
      value: /^[a-zA-Z\s'-]+$/,
      message: 'Name can only contain letters, spaces, hyphens, and apostrophes',
    },
  },

  // Company name
  company: {
    minLength: {
      value: 2,
      message: 'Company name must be at least 2 characters',
    },
    maxLength: {
      value: 100,
      message: 'Company name must not exceed 100 characters',
    },
  },

  // Message/description
  message: {
    required: 'Please describe your request',
    minLength: {
      value: 10,
      message: 'Please provide at least 10 characters',
    },
    maxLength: {
      value: 1000,
      message: 'Message must not exceed 1000 characters',
    },
  },

  // Service selection
  service: {
    required: 'Please select a service',
  },

  // Department selection
  department: {
    required: 'Please select a department',
  },
};

// Sanitize input to prevent XSS
export const sanitizeInput = (value) => {
  if (typeof value !== 'string') return value;
  return value
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// CSRF token generator
export const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
};

// Password strength checker
export const getPasswordStrength = (password) => {
  let score = 0;
  if (!password) return { score: 0, label: 'None', color: 'bg-gray-300' };

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z\d]/.test(password)) score++;

  if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score <= 4) return { score, label: 'Medium', color: 'bg-amber-500' };
  return { score, label: 'Strong', color: 'bg-green-500' };
};

// Rate limiting for form submissions
const submissionTracker = new Map();

export const canSubmit = (formId, cooldownMs = 3000) => {
  const lastSubmission = submissionTracker.get(formId);
  const now = Date.now();
  if (lastSubmission && now - lastSubmission < cooldownMs) {
    return false;
  }
  submissionTracker.set(formId, now);
  return true;
};

// Validate file uploads
export const validateFile = (file, options = {}) => {
  const { maxSize = 5 * 1024 * 1024, types = ['image/jpeg', 'image/png', 'image/webp'] } = options;
  const errors = [];

  if (file.size > maxSize) {
    errors.push(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
  }
  if (!types.includes(file.type)) {
    errors.push(`File type must be: ${types.join(', ')}`);
  }
  return errors;
};
