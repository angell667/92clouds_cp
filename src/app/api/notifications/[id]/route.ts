import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const notification = await prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });

    return successResponse(notification);
  } catch (error) {
    return handleApiError(error, "Notification not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.notification.delete({ where: { id } });
    return successResponse({ message: "Notification deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Notification not found");
  }
}
