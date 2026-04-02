import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        applications: { include: { job: true } },
        documents: true,
        interviews: true,
        alerts: true,
        savedJobs: { include: { job: true } },
        notifications: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!user) {
      return errorResponse("User not found", 404);
    }

    return successResponse(user);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { firstName, lastName, phone, avatarUrl, isActive } = body;

    const user = await prisma.user.update({
      where: { id },
      data: { firstName, lastName, phone, avatarUrl, isActive },
    });

    return successResponse(user);
  } catch (error) {
    return handleApiError(error, "User not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.user.delete({ where: { id } });
    return successResponse({ message: "User deleted successfully" });
  } catch (error) {
    return handleApiError(error, "User not found");
  }
}
