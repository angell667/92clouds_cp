import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const application = await prisma.application.findUnique({
      where: { id },
      include: {
        candidate: { select: { id: true, firstName: true, lastName: true, email: true } },
        job: { include: { company: true } },
        interviews: true,
      },
    });

    if (!application) {
      return errorResponse("Application not found", 404);
    }

    return successResponse(application);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { status, coverLetter, resumeUrl, notes } = body;

    const application = await prisma.application.update({
      where: { id },
      data: { status, coverLetter, resumeUrl, notes },
    });

    return successResponse(application);
  } catch (error) {
    return handleApiError(error, "Application not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.application.delete({ where: { id } });
    return successResponse({ message: "Application deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Application not found");
  }
}
