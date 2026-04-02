import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const document = await prisma.document.findUnique({
      where: { id },
      include: { candidate: true },
    });

    if (!document) {
      return errorResponse("Document not found", 404);
    }

    return successResponse(document);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { status, expiryDate, verifiedBy } = body;

    const document = await prisma.document.update({
      where: { id },
      data: {
        status,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
        verifiedBy,
        verifiedAt: status === "VERIFIED" ? new Date() : undefined,
      },
    });

    return successResponse(document);
  } catch (error) {
    return handleApiError(error, "Document not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.document.delete({ where: { id } });
    return successResponse({ message: "Document deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Document not found");
  }
}
