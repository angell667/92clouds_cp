import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get("candidateId");
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (type) where.type = type;

    const documents = await prisma.document.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { uploadedAt: "desc" },
    });

    return successResponse(documents);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidateId, type, fileName, fileUrl, fileSize, expiryDate } = body;

    if (!candidateId || !type || !fileName || !fileUrl || !fileSize) {
      return errorResponse("Missing required fields", 400);
    }

    const document = await prisma.document.create({
      data: { candidateId, type, fileName, fileUrl, fileSize, expiryDate: expiryDate ? new Date(expiryDate) : null },
    });

    return successResponse(document, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
