export async function successResponse(data: unknown, status = 200) {
  return Response.json({ success: true, data }, { status });
}

export async function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

export async function handleApiError(error: unknown, message = "Internal server error") {
  console.error("API Error:", error);
  if (error instanceof Error) {
    return errorResponse(error.message);
  }
  return errorResponse(message, 500);
}
