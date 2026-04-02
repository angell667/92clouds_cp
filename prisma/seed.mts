import { PrismaClient } from "../src/generated/prisma";
import * as crypto from "node:crypto";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  const passwordHash = crypto.createHash("sha256").update("password123").digest("hex");

  const user1 = await prisma.user.upsert({
    where: { email: "john.doe@example.com" },
    update: {},
    create: {
      email: "john.doe@example.com",
      passwordHash,
      firstName: "John",
      lastName: "Doe",
      phone: "+1-555-0101",
      role: "CANDIDATE",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "jane.smith@example.com" },
    update: {},
    create: {
      email: "jane.smith@example.com",
      passwordHash,
      firstName: "Jane",
      lastName: "Smith",
      phone: "+1-555-0102",
      role: "CANDIDATE",
    },
  });

  console.log("✅ Users created");

  await prisma.candidateProfile.upsert({
    where: { userId: user1.id },
    update: {},
    create: {
      userId: user1.id,
      licenseType: "RN",
      licenseNumber: "RN-123456",
      licenseExpiryDate: new Date("2026-12-31"),
      yearsOfExperience: 5,
      specializations: JSON.stringify(["Home Health", "Geriatric Care", "Wound Care"]),
      preferredLocation: "San Francisco, CA",
      employmentType: "FULL_TIME",
      expectedSalaryMin: 55,
      expectedSalaryMax: 65,
      availability: "IMMEDIATE",
      bio: "Experienced RN seeking home health position",
    },
  });

  await prisma.candidateProfile.upsert({
    where: { userId: user2.id },
    update: {},
    create: {
      userId: user2.id,
      licenseType: "LPN",
      licenseNumber: "LPN-789012",
      licenseExpiryDate: new Date("2027-06-30"),
      yearsOfExperience: 3,
      specializations: JSON.stringify(["Pediatrics", "Elderly Care"]),
      preferredLocation: "Los Angeles, CA",
      employmentType: "PART_TIME",
      expectedSalaryMin: 35,
      expectedSalaryMax: 45,
      availability: "TWO_WEEKS",
      bio: "Compassionate LPN with pediatric experience",
    },
  });

  console.log("✅ Candidate profiles created");

  const company1 = await prisma.company.upsert({
    where: { id: "comp_001" },
    update: {},
    create: {
      id: "comp_001",
      name: "Premium Care Services",
      contactEmail: "hr@premiumcare.com",
      contactPhone: "+1-555-0201",
      address: "123 Healthcare Blvd, San Francisco, CA",
      website: "https://premiumcare.com",
      description: "Leading home healthcare provider in the Bay Area",
      logoUrl: "",
    },
  });

  const company2 = await prisma.company.upsert({
    where: { id: "comp_002" },
    update: {},
    create: {
      id: "comp_002",
      name: "Sunrise Home Health",
      contactEmail: "jobs@sunrisehealth.com",
      contactPhone: "+1-555-0202",
      address: "456 Wellness Ave, Los Angeles, CA",
      website: "https://sunrisehealth.com",
      description: "Compassionate home health services",
      logoUrl: "",
    },
  });

  console.log("✅ Companies created");

  const job1 = await prisma.job.upsert({
    where: { id: "job_001" },
    update: {},
    create: {
      id: "job_001",
      companyId: company1.id,
      title: "Home Health Registered Nurse",
      location: "San Francisco, CA",
      salaryMin: 55,
      salaryMax: 65,
      salaryUnit: "HOURLY",
      type: "FULL_TIME",
      category: "Nursing",
      description: "We are seeking a compassionate RN to provide home health care services to patients in the San Francisco Bay Area.",
      requirements: JSON.stringify(["Active RN license", "2+ years experience", "BLS certification", "Valid driver's license"]),
      benefits: JSON.stringify(["Health insurance", "401k", "Paid time off", "Mileage reimbursement"]),
      logoUrl: "",
    },
  });

  const job2 = await prisma.job.upsert({
    where: { id: "job_002" },
    update: {},
    create: {
      id: "job_002",
      companyId: company2.id,
      title: "Pediatric Home Care Nurse",
      location: "Los Angeles, CA",
      salaryMin: 45,
      salaryMax: 55,
      salaryUnit: "HOURLY",
      type: "PART_TIME",
      category: "Pediatrics",
      description: "Looking for an experienced nurse to provide pediatric home care services.",
      requirements: JSON.stringify(["Active RN or LPN license", "Pediatric experience", "CPR certification"]),
      benefits: JSON.stringify(["Flexible schedule", "Health insurance", "Continuing education"]),
      logoUrl: "",
    },
  });

  const job3 = await prisma.job.upsert({
    where: { id: "job_003" },
    update: {},
    create: {
      id: "job_003",
      companyId: company1.id,
      title: "Elderly Care Specialist",
      location: "San Francisco, CA",
      salaryMin: 35,
      salaryMax: 45,
      salaryUnit: "HOURLY",
      type: "CONTRACT",
      category: "Elderly Care",
      description: "Provide compassionate care for elderly patients in their homes.",
      requirements: JSON.stringify(["CNA or LPN license", "Geriatric experience", "Compassionate nature"]),
      benefits: JSON.stringify(["Competitive pay", "Flexible hours"]),
      logoUrl: "",
    },
  });

  console.log("✅ Jobs created");

  const application1 = await prisma.application.upsert({
    where: { candidateId_jobId: { candidateId: user1.id, jobId: job1.id } },
    update: {},
    create: {
      candidateId: user1.id,
      jobId: job1.id,
      status: "UNDER_REVIEW",
      coverLetter: "I am very interested in this position and believe my experience makes me a great fit.",
    },
  });

  const application2 = await prisma.application.upsert({
    where: { candidateId_jobId: { candidateId: user2.id, jobId: job2.id } },
    update: {},
    create: {
      candidateId: user2.id,
      jobId: job2.id,
      status: "INTERVIEW_SCHEDULED",
      coverLetter: "I have extensive pediatric experience and would love to join your team.",
    },
  });

  console.log("✅ Applications created");

  await prisma.savedJob.upsert({
    where: { candidateId_jobId: { candidateId: user1.id, jobId: job2.id } },
    update: {},
    create: {
      candidateId: user1.id,
      jobId: job2.id,
    },
  });

  await prisma.savedJob.upsert({
    where: { candidateId_jobId: { candidateId: user2.id, jobId: job1.id } },
    update: {},
    create: {
      candidateId: user2.id,
      jobId: job1.id,
    },
  });

  console.log("✅ Saved jobs created");

  await prisma.document.createMany({
    data: [
      {
        candidateId: user1.id,
        type: "RESUME",
        fileName: "john_doe_resume.pdf",
        fileUrl: "/documents/john_doe_resume.pdf",
        fileSize: 245000,
        status: "VERIFIED",
      },
      {
        candidateId: user1.id,
        type: "LICENSE",
        fileName: "rn_license.pdf",
        fileUrl: "/documents/rn_license.pdf",
        fileSize: 180000,
        status: "VERIFIED",
        expiryDate: new Date("2026-12-31"),
      },
      {
        candidateId: user2.id,
        type: "RESUME",
        fileName: "jane_smith_resume.pdf",
        fileUrl: "/documents/jane_smith_resume.pdf",
        fileSize: 220000,
        status: "PENDING",
      },
    ],
  });

  console.log("✅ Documents created");

  await prisma.complianceRecord.createMany({
    data: [
      { candidateId: user1.id, documentType: "RN License", status: "VALID", category: "PROFESSIONAL", expiryDate: new Date("2026-12-31") },
      { candidateId: user1.id, documentType: "Background Check", status: "CLEAR", category: "LEGAL", expiryDate: new Date("2026-06-30") },
      { candidateId: user1.id, documentType: "CPR Certification", status: "VALID", category: "TRAINING", expiryDate: new Date("2026-09-30") },
      { candidateId: user2.id, documentType: "LPN License", status: "VALID", category: "PROFESSIONAL", expiryDate: new Date("2027-06-30") },
      { candidateId: user2.id, documentType: "Background Check", status: "PENDING", category: "LEGAL" },
    ],
  });

  console.log("✅ Compliance records created");

  await prisma.interview.create({
    data: {
      applicationId: application2.id,
      candidateId: user2.id,
      companyId: company2.id,
      scheduledAt: new Date("2026-04-10T14:00:00Z"),
      type: "VIDEO_CALL",
      status: "CONFIRMED",
      meetingUrl: "https://zoom.us/j/123456789",
    },
  });

  console.log("✅ Interviews created");

  await prisma.jobAlert.createMany({
    data: [
      { candidateId: user1.id, keyword: "Home Health RN", location: "San Francisco, CA", frequency: "DAILY", status: "ACTIVE" },
      { candidateId: user2.id, keyword: "Pediatric Nurse", location: "Los Angeles, CA", frequency: "WEEKLY", status: "ACTIVE" },
    ],
  });

  console.log("✅ Job alerts created");

  console.log("🎉 Database seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
