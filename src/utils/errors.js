export class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const DATABASE_ERRORS = {
  "23502": [400, "A required field is missing"],
  "23503": [400, "Related record not found (check the ids you sent)"],
  "22001": [400, "Value is too long"],
  "22P02": [400, "Invalid value sent"],
  "22003": [400, "Invalid value sent"],
  "22007": [400, "Invalid date sent"],
  "22008": [400, "Invalid date sent"],
};

export function sendError(res, err, label = "Record") {
  if (err instanceof AppError) {
    return res.status(err.status).json({ status: err.status, message: err.message });
  }
  if (err.code === "23505") {
    return res.status(409).json({ status: 409, message: `${label} already exists` });
  }
  const known = DATABASE_ERRORS[err.code];
  if (known) {
    return res.status(known[0]).json({ status: known[0], message: known[1] });
  }
  console.error(err);
  return res.status(500).json({ status: 500, message: "Internal server error", error: err.message });
}
