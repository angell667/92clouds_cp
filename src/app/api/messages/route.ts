import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const senderId = searchParams.get("senderId");
    const receiverId = searchParams.get("receiverId");

    const where: Record<string, unknown> = {};
    if (senderId && receiverId) {
      where.OR = [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ];
    } else if (receiverId) {
      where.receiverId = receiverId;
    }

    const messages = await prisma.message.findMany({
      where,
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { sentAt: "desc" },
    });

    return successResponse(messages);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { senderId, receiverId, applicationId, subject, body: messageBody } = body;

    if (!senderId || !receiverId || !subject || !messageBody) {
      return errorResponse("Missing required fields", 400);
    }

    const message = await prisma.message.create({
      data: { senderId, receiverId, applicationId, subject, body: messageBody },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return successResponse(message, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
