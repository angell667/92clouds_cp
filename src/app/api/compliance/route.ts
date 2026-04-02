import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get("candidateId");
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (category) where.category = category;
    if (status) where.status = status;

    const records = await prisma.complianceRecord.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { submittedAt: "desc" },
    });

    return successResponse(records);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { candidateId, documentType, category, expiryDate, documentId } = body;

    if (!candidateId || !documentType || !category) {
      return errorResponse("Missing required fields", 400);
    }

    const record = await prisma.complianceRecord.create({
      data: { candidateId, documentType, category, expiryDate: expiryDate ? new Date(expiryDate) : null, documentId },
    });

    return successResponse(record, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
