import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const interview = await prisma.interview.findUnique({
      where: { id },
      include: {
        application: { include: { job: { include: { company: true } } } },
        candidate: true,
      },
    });

    if (!interview) {
      return errorResponse("Interview not found", 404);
    }

    return successResponse(interview);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { scheduledAt, type, status, meetingUrl, notes } = body;

    const interview = await prisma.interview.update({
      where: { id },
      data: {
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        type,
        status,
        meetingUrl,
        notes,
      },
    });

    return successResponse(interview);
  } catch (error) {
    return handleApiError(error, "Interview not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.interview.delete({ where: { id } });
    return successResponse({ message: "Interview deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Interview not found");
  }
}
