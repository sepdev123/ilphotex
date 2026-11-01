/**
 * Input validation middleware
 */

// Sanitize string input
const sanitize = (value) => {
  if (typeof value !== 'string') return value;
  return value
    .trim()
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Validate email
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Validate phone (Rwanda format)
const isValidPhone = (phone) => /^(\+?250|0)?[7][0-9]{8}$/.test(phone);

// Registration validation
export const validateRegistration = (req, res, next) => {
  const { name, email, phone, password } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  if (name && !/^[a-zA-Z\s'-]+$/.test(name)) {
    errors.push('Name can only contain letters, spaces, hyphens, and apostrophes');
  }

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!phone || !isValidPhone(phone)) {
    errors.push('Valid Rwanda phone number is required (e.g., 0788123456)');
  }

  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (password && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.push('Password must contain uppercase, lowercase, and a number');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  // Sanitize inputs
  req.body.name = sanitize(name);
  req.body.email = sanitize(email.toLowerCase());
  req.body.phone = sanitize(phone);

  next();
};

// Login validation
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }
  if (!password) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  req.body.email = sanitize(email.toLowerCase());
  next();
};

// Quotation validation
export const validateQuotation = (req, res, next) => {
  const { name, email, phone, department_id, service_name, message } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }
  if (!phone || !isValidPhone(phone)) {
    errors.push('Valid phone number is required');
  }
  if (!department_id) {
    errors.push('Department is required');
  }
  if (!service_name || service_name.trim().length < 2) {
    errors.push('Service name is required');
  }
  if (!message || message.trim().length < 10) {
    errors.push('Please provide at least 10 characters describing your request');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  // Sanitize inputs
  req.body.name = sanitize(name);
  req.body.email = sanitize(email.toLowerCase());
  req.body.phone = sanitize(phone);
  req.body.service_name = sanitize(service_name);
  req.body.message = sanitize(message);
  req.body.company = req.body.company ? sanitize(req.body.company) : null;
  req.body.specific_service = req.body.specific_service ? sanitize(req.body.specific_service) : req.body.service_name;
  req.body.location = req.body.location ? sanitize(req.body.location) : null;
  req.body.additional_notes = req.body.additional_notes ? sanitize(req.body.additional_notes) : null;

  if (req.body.quantity !== undefined && req.body.quantity !== '') {
    const quantity = Number(req.body.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      return res.status(400).json({ message: 'Quantity must be greater than zero' });
    }
    req.body.quantity = quantity;
  } else {
    req.body.quantity = null;
  }

  if (req.body.budget !== undefined && req.body.budget !== '') {
    const budget = Number(req.body.budget);
    if (!Number.isFinite(budget) || budget < 0) {
      return res.status(400).json({ message: 'Budget must be a valid non-negative amount' });
    }
    req.body.budget = budget;
  } else {
    req.body.budget = null;
  }

  next();
};

export default { validateRegistration, validateLogin, validateQuotation };
