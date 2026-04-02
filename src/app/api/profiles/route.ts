import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET() {
  try {
    const profiles = await prisma.candidateProfile.findMany({
      include: { user: true },
      orderBy: { updatedAt: "desc" },
    });
    return successResponse(profiles);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, licenseType, licenseNumber, licenseExpiryDate, yearsOfExperience, specializations, preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio } = body;

    if (!userId || !licenseType || !licenseNumber) {
      return errorResponse("Missing required fields", 400);
    }

    const profile = await prisma.candidateProfile.create({
      data: {
        userId,
        licenseType,
        licenseNumber,
        licenseExpiryDate: licenseExpiryDate ? new Date(licenseExpiryDate) : null,
        yearsOfExperience: yearsOfExperience || 0,
        specializations: specializations ? JSON.stringify(specializations) : "[]",
        preferredLocation,
        employmentType,
        expectedSalaryMin,
        expectedSalaryMax,
        availability,
        bio,
      },
      include: { user: true },
    });

    return successResponse(profile, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
