import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const record = await prisma.complianceRecord.findUnique({
      where: { id },
    });

    if (!record) {
      return errorResponse("Compliance record not found", 404);
    }

    return successResponse(record);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { status, expiryDate, documentId } = body;

    const record = await prisma.complianceRecord.update({
      where: { id },
      data: { status, expiryDate: expiryDate ? new Date(expiryDate) : null, documentId },
    });

    return successResponse(record);
  } catch (error) {
    return handleApiError(error, "Compliance record not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.complianceRecord.delete({ where: { id } });
    return successResponse({ message: "Compliance record deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Compliance record not found");
  }
}
