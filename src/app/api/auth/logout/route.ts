import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return errorResponse("Missing token", 400);
    }

    const session = await prisma.session.findUnique({ where: { token } });

    if (!session) {
      return errorResponse("Invalid session", 401);
    }

    await prisma.session.delete({ where: { token } });

    return successResponse({ message: "Logged out successfully" });
  } catch (error) {
    return handleApiError(error);
  }
}
