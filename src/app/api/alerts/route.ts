import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get("candidateId");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (status) where.status = status;

    const alerts = await prisma.jobAlert.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(alerts);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidateId, keyword, location, frequency } = body;

    if (!candidateId || !keyword) {
      return errorResponse("Missing required fields", 400);
    }

    const alert = await prisma.jobAlert.create({
      data: { candidateId, keyword, location, frequency: frequency || "DAILY" },
    });

    return successResponse(alert, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
