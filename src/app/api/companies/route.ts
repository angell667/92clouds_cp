import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      include: { jobs: true },
      orderBy: { name: "asc" },
    });
    return successResponse(companies);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, contactEmail, contactPhone, address, website, description, logoUrl } = body;

    if (!name || !contactEmail) {
      return errorResponse("Missing required fields", 400);
    }

    const company = await prisma.company.create({
      data: { name, contactEmail, contactPhone, address, website, description, logoUrl },
    });

    return successResponse(company, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
