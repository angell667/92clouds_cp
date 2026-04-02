import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const message = await prisma.message.findUnique({
      where: { id },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    if (!message) {
      return errorResponse("Message not found", 404);
    }

    return successResponse(message);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const message = await prisma.message.update({
      where: { id },
      data: { isRead: true, readAt: new Date() },
    });

    return successResponse(message);
  } catch (error) {
    return handleApiError(error, "Message not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.message.delete({ where: { id } });
    return successResponse({ message: "Message deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Message not found");
  }
}
