const PHONE_PATTERN = /^998\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_INT = 2147483647;

export const str = (extra = {}) => ({ type: "string", max: 255, ...extra });
export const fk = (extra = {}) => ({ type: "int", required: true, ...extra });

const cleanPhone = (value) => String(value).replace(/[\s\-()+]/g, "");

const isEmpty = (value) => value === undefined || value === null || value === "";

const checks = {
  string(value, rule, field) {
    if (typeof value !== "string") return { error: `${field} must be text` };
    const max = rule.max || 255;
    if (rule.min && value.length < rule.min) return { error: `${field} must be at least ${rule.min} characters` };
    if (value.length > max) return { error: `${field} must be at most ${max} characters` };
    return { value };
  },

  phone(value) {
    const phone = cleanPhone(value);
    if (!PHONE_PATTERN.test(phone)) return { error: "phone is invalid. Use format 998901234567 (998 + 9 digits)" };
    return { value: phone };
  },

  email(value) {
    const email = String(value).toLowerCase();
    if (!EMAIL_PATTERN.test(email) || email.length > 255) return { error: "email is invalid. Example: ali@gmail.com" };
    return { value: email };
  },

  password(value) {
    const password = String(value);
    if (password.length < 6) return { error: "password must be at least 6 characters" };
    if (password.length > 64) return { error: "password must be at most 64 characters" };
    return { value: password };
  },

  int(value, rule, field) {
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 1) return { error: `${field} must be a positive integer` };
    return { value: number };
  },

  intn(value, rule, field) {
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 0 || number > MAX_INT) {
      return { error: `${field} must be a number (0 or more)` };
    }
    return { value: number };
  },

  boolean(value, rule, field) {
    if (value === true || value === "true") return { value: true };
    if (value === false || value === "false") return { value: false };
    return { error: `${field} must be true or false` };
  },

  url(value, rule, field) {
    try {
      const link = new URL(String(value));
      if (!["http:", "https:"].includes(link.protocol) || String(value).length > 255) throw new Error();
      return { value: String(value) };
    } catch {
      return { error: `${field} must be a valid http(s) link (max 255 characters)` };
    }
  },

  datetime(value, rule, field) {
    if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
      return { error: `${field} must be a date like 2026-12-31 or 2026-12-31T18:00:00` };
    }
    return { value };
  },

  enum(value, rule, field) {
    if (!rule.values.includes(value)) return { error: `${field} must be one of: ${rule.values.join(", ")}` };
    return { value };
  },
};

function readBody(schema, body, partial) {
  const clean = {};
  const errors = [];

  for (const [field, rule] of Object.entries(schema)) {
    let value = body[field];
    if (isEmpty(value) && rule.alias) value = body[rule.alias];
    if (typeof value === "string") value = value.trim();

    if (isEmpty(value)) {
      if (rule.required && !partial) errors.push(`${field} is required`);
      continue;
    }

    const result = checks[rule.type](value, rule, field);
    if (result.error) errors.push(result.error);
    else clean[field] = result.value;
  }

  return { clean, errors };
}

export function validate(schema, { partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ status: 400, message: "Request body must be a JSON object" });
    }

    const { clean, errors } = readBody(schema, body, partial);
    if (errors.length) {
      return res.status(400).json({ status: 400, message: errors[0], errors });
    }
    if (partial && Object.keys(clean).length === 0) {
      return res.status(400).json({ status: 400, message: "Nothing to update" });
    }

    req.body = clean;
    next();
  };
}

export function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ status: 400, message: "id must be a positive integer" });
  }
  next();
}
