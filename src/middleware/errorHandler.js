const errorHandler = (error, _req, res, _next) => {
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid task id format" });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal server error";
  return res.status(statusCode).json({ message });
};

module.exports = errorHandler;