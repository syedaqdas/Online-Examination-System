function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  console.error(error);

  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "A record with the same unique value already exists." });
  }

  if (error.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ message: "The referenced record does not exist." });
  }

  return res.status(error.status || 500).json({
    message: error.message || "An unexpected server error occurred."
  });
}

module.exports = { notFound, errorHandler };
