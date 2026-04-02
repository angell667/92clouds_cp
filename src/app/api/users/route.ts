import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: { profile: true },
      orderBy: { createdAt: "desc" },
    });
    return successResponse(users);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, passwordHash, firstName, lastName, phone, role } = body;

    if (!email || !passwordHash || !firstName || !lastName) {
      return errorResponse("Missing required fields", 400);
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorResponse("User with this email already exists", 409);
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName,
        lastName,
        phone,
        role: role || "CANDIDATE",
      },
    });

    return successResponse(user, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
