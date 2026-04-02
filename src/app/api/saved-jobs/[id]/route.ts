import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get("candidateId");
    const jobId = searchParams.get("jobId");

    if (!candidateId || !jobId) {
      return errorResponse("Missing required fields", 400);
    }

    await prisma.savedJob.delete({
      where: { candidateId_jobId: { candidateId, jobId } },
    });

    return successResponse({ message: "Job removed from saved" });
  } catch (error) {
    return handleApiError(error, "Saved job not found");
  }
}
