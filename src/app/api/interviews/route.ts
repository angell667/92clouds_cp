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

    const interviews = await prisma.interview.findMany({
      where,
      include: {
        application: { include: { job: { include: { company: true } } } },
        candidate: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { scheduledAt: "asc" },
    });

    return successResponse(interviews);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { applicationId, candidateId, companyId, scheduledAt, type, meetingUrl, notes } = body;

    if (!applicationId || !candidateId || !companyId || !scheduledAt || !type) {
      return errorResponse("Missing required fields", 400);
    }

    const interview = await prisma.interview.create({
      data: { applicationId, candidateId, companyId, scheduledAt: new Date(scheduledAt), type, meetingUrl, notes },
      include: { application: { include: { job: true } } },
    });

    return successResponse(interview, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
