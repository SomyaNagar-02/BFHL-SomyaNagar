function errorHandler(error, req, res, next) {
  console.log(error.message);

  res.status(error.statusCode || 400).json({
    success: false,
    message: error.message || "Something went wrong"
  });
}

module.exports = errorHandler;
