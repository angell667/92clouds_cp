import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const isRead = searchParams.get("isRead");

    const where: Record<string, unknown> = {};
    if (userId) where.userId = userId;
    if (isRead !== null) where.isRead = isRead === "true";

    const notifications = await prisma.notification.findMany({
      where,
      include: { user: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(notifications);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, type, title, body: notificationBody, channel } = body;

    if (!userId || !type || !title || !notificationBody) {
      return errorResponse("Missing required fields", 400);
    }

    const notification = await prisma.notification.create({
      data: { userId, type, title, body: notificationBody, channel: channel || "IN_APP" },
    });

    return successResponse(notification, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
