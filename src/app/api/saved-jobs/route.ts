import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get("candidateId");

    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;

    const savedJobs = await prisma.savedJob.findMany({
      where,
      include: {
        job: { include: { company: true } },
        candidate: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { savedAt: "desc" },
    });

    return successResponse(savedJobs);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidateId, jobId } = body;

    if (!candidateId || !jobId) {
      return errorResponse("Missing required fields", 400);
    }

    const existing = await prisma.savedJob.findUnique({
      where: { candidateId_jobId: { candidateId, jobId } },
    });

    if (existing) {
      return errorResponse("Job already saved", 409);
    }

    const savedJob = await prisma.savedJob.create({
      data: { candidateId, jobId },
      include: { job: { include: { company: true } } },
    });

    return successResponse(savedJob, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
