import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, firstName, lastName, phone } = body;

    if (!email || !password || !firstName || !lastName) {
      return errorResponse("Missing required fields", 400);
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse("User with this email already exists", 409);
    }

    const passwordHash = crypto.createHash("sha256").update(password).digest("hex");

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName,
        lastName,
        phone,
      },
    });

    return successResponse({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
