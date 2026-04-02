import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/utils/api-helpers";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const profile = await prisma.candidateProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!profile) {
      return errorResponse("Profile not found", 404);
    }

    return successResponse(profile);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await _request.json();
    const { licenseType, licenseNumber, licenseExpiryDate, yearsOfExperience, specializations, preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio } = body;

    const profile = await prisma.candidateProfile.update({
      where: { id },
      data: {
        licenseType,
        licenseNumber,
        licenseExpiryDate: licenseExpiryDate ? new Date(licenseExpiryDate) : null,
        yearsOfExperience,
        specializations: specializations ? JSON.stringify(specializations) : undefined,
        preferredLocation,
        employmentType,
        expectedSalaryMin,
        expectedSalaryMax,
        availability,
        bio,
      },
    });

    return successResponse(profile);
  } catch (error) {
    return handleApiError(error, "Profile not found");
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.candidateProfile.delete({ where: { id } });
    return successResponse({ message: "Profile deleted successfully" });
  } catch (error) {
    return handleApiError(error, "Profile not found");
  }
}
