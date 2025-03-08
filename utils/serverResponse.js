//success response
export async function sucessResponse(res, message = "", data = null) {
  res.status(200).json({
    error: false,
    status: 200,
    message,
    data,
  });
}

//error response
export async function errorResponse(res, statusCode, message) {
  res.status(statusCode).json({
    error: true,
    status: statusCode,
    message,
    data: null,
  });
}
