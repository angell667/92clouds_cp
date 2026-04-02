import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        company: true,
        applications: true,
        savedBy: true,
      },
    });

    if (!job) {
      return errorResponse("Job not found", 404);
    }

    return successResponse(job);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { title, location, salaryMin, salaryMax, salaryUnit, type, category, description, requirements, benefits, expiresAt, isActive, logoUrl } = body;

    const job = await prisma.job.update({
      where: { id },
      data: {
        title,
        location,
        salaryMin,
        salaryMax,
        salaryUnit,
        type,
        category,
        description,
        requirements: requirements ? JSON.stringify(requirements) : undefined,
        benefits: benefits ? JSON.stringify(benefits) : undefined,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        isActive,
        logoUrl,
      },
    });

    return successResponse(job);
  } catch (error) {
    return handleApiError(error, "Job not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.job.delete({ where: { id } });
    return successResponse({ message: "Job deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Job not found");
  }
}
