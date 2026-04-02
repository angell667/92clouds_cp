import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const active = searchParams.get("active");

    const where: Record<string, unknown> = {};
    if (active !== null) where.isActive = active === "true";
    if (type) where.type = type;
    if (category) where.category = category;
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { location: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const jobs = await prisma.job.findMany({
      where,
      include: { company: true },
      orderBy: { postedAt: "desc" },
    });

    return successResponse(jobs);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { companyId, title, location, salaryMin, salaryMax, salaryUnit, type, category, description, requirements, benefits, expiresAt, logoUrl } = body;

    if (!companyId || !title || !location || !salaryMin || !salaryMax || !type || !category || !description) {
      return errorResponse("Missing required fields", 400);
    }

    const job = await prisma.job.create({
      data: {
        companyId,
        title,
        location,
        salaryMin,
        salaryMax,
        salaryUnit: salaryUnit || "HOURLY",
        type,
        category,
        description,
        requirements: requirements ? JSON.stringify(requirements) : "[]",
        benefits: benefits ? JSON.stringify(benefits) : "[]",
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        logoUrl,
      },
      include: { company: true },
    });

    return successResponse(job, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
