import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const company = await prisma.company.findUnique({
      where: { id },
      include: { jobs: true },
    });

    if (!company) {
      return errorResponse("Company not found", 404);
    }

    return successResponse(company);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { name, contactEmail, contactPhone, address, website, description, logoUrl, isActive } = body;

    const company = await prisma.company.update({
      where: { id },
      data: { name, contactEmail, contactPhone, address, website, description, logoUrl, isActive },
    });

    return successResponse(company);
  } catch (error) {
    return handleApiError(error, "Company not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.company.delete({ where: { id } });
    return successResponse({ message: "Company deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Company not found");
  }
}
