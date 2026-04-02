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

    const applications = await prisma.application.findMany({
      where,
      include: {
        candidate: { select: { id: true, firstName: true, lastName: true, email: true } },
        job: { include: { company: true } },
      },
      orderBy: { appliedAt: "desc" },
    });

    return successResponse(applications);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidateId, jobId, coverLetter, resumeUrl } = body;

    if (!candidateId || !jobId) {
      return errorResponse("Missing required fields", 400);
    }

    const existing = await prisma.application.findUnique({
      where: { candidateId_jobId: { candidateId, jobId } },
    });

    if (existing) {
      return errorResponse("Application already exists for this job", 409);
    }

    const application = await prisma.application.create({
      data: {
        candidateId,
        jobId,
        coverLetter,
        resumeUrl,
      },
      include: { job: { include: { company: true } } },
    });

    return successResponse(application, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
