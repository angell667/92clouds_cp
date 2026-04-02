import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const alert = await prisma.jobAlert.findUnique({
      where: { id },
    });

    if (!alert) {
      return errorResponse("Alert not found", 404);
    }

    return successResponse(alert);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { keyword, location, frequency, status } = body;

    const alert = await prisma.jobAlert.update({
      where: { id },
      data: { keyword, location, frequency, status },
    });

    return successResponse(alert);
  } catch (error) {
    return handleApiError(error, "Alert not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.jobAlert.delete({ where: { id } });
    return successResponse({ message: "Alert deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Alert not found");
  }
}
