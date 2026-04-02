import express from "express";
import cors from "cors";
import crypto from "crypto";
import { PrismaClient } from "./src/generated/prisma";

const app = express();
const PORT = 6000;

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Helper functions
function successRes(res: any, data: unknown, status = 200) {
  return res.status(status).json({ success: true, data });
}

function errorRes(res: any, message: string, status = 400) {
  return res.status(status).json({ success: false, error: message });
}

function handleError(res: any, error: unknown, message = "Internal server error") {
  console.error("API Error:", error);
  if (error instanceof Error) {
    return errorRes(res, error.message);
  }
  return errorRes(res, message, 500);
}

// ============================================
// AUTH ROUTES
// ============================================

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;
    if (!email || !password || !firstName || !lastName) {
      return errorRes(res, "Missing required fields", 400);
    }
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorRes(res, "User with this email already exists", 409);
    }
    const passwordHash = crypto.createHash("sha256").update(password).digest("hex");
    const user = await prisma.user.create({
      data: { email, passwordHash, firstName, lastName, phone },
    });
    return successRes(res, { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName }, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorRes(res, "Missing required fields", 400);
    }
    const passwordHash = crypto.createHash("sha256").update(password).digest("hex");
    const user = await prisma.user.findFirst({
      where: { email, passwordHash },
      include: { profile: true },
    });
    if (!user) {
      return errorRes(res, "Invalid email or password", 401);
    }
    if (!user.isActive) {
      return errorRes(res, "Account is deactivated", 403);
    }
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    await prisma.session.create({ data: { userId: user.id, token, expiresAt } });
    await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    return successRes(res, {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      token,
    });
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/auth/logout", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return errorRes(res, "Missing token", 400);
    }
    const session = await prisma.session.findUnique({ where: { token } });
    if (!session) {
      return errorRes(res, "Invalid session", 401);
    }
    await prisma.session.delete({ where: { token } });
    return successRes(res, { message: "Logged out successfully" });
  } catch (error) {
    return handleError(res, error);
  }
});

// ============================================
// USERS ROUTES
// ============================================

app.get("/api/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({ include: { profile: true }, orderBy: { createdAt: "desc" } });
    return successRes(res, users);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const { email, passwordHash, firstName, lastName, phone, role } = req.body;
    if (!email || !passwordHash || !firstName || !lastName) {
      return errorRes(res, "Missing required fields", 400);
    }
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return errorRes(res, "User with this email already exists", 409);
    }
    const user = await prisma.user.create({
      data: { email, passwordHash, firstName, lastName, phone, role: role || "CANDIDATE" },
    });
    return successRes(res, user, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: {
        profile: true,
        applications: { include: { job: true } },
        documents: true,
        interviews: true,
        alerts: true,
        savedJobs: { include: { job: true } },
        notifications: { orderBy: { createdAt: "desc" } },
      },
    });
    if (!user) return errorRes(res, "User not found", 404);
    return successRes(res, user);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/users/:id", async (req, res) => {
  try {
    const { firstName, lastName, phone, avatarUrl, isActive } = req.body;
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { firstName, lastName, phone, avatarUrl, isActive },
    });
    return successRes(res, user);
  } catch (error) {
    return handleError(res, error, "User not found");
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await prisma.user.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "User deleted successfully" });
  } catch (error) {
    return handleError(res, error, "User not found");
  }
});

// ============================================
// JOBS ROUTES
// ============================================

app.get("/api/jobs", async (req, res) => {
  try {
    const { search, type, category, active } = req.query;
    const where: Record<string, unknown> = {};
    if (active !== undefined) where.isActive = active === "true";
    if (type) where.type = type;
    if (category) where.category = category;
    if (search) {
      where.OR = [
        { title: { contains: search as string } },
        { location: { contains: search as string } },
        { description: { contains: search as string } },
      ];
    }
    const jobs = await prisma.job.findMany({ where, include: { company: true }, orderBy: { postedAt: "desc" } });
    return successRes(res, jobs);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/jobs", async (req, res) => {
  try {
    const { companyId, title, location, salaryMin, salaryMax, salaryUnit, type, category, description, requirements, benefits, expiresAt, logoUrl } = req.body;
    if (!companyId || !title || !location || !salaryMin || !salaryMax || !type || !category || !description) {
      return errorRes(res, "Missing required fields", 400);
    }
    const job = await prisma.job.create({
      data: {
        companyId, title, location, salaryMin, salaryMax,
        salaryUnit: salaryUnit || "HOURLY", type, category, description,
        requirements: requirements ? JSON.stringify(requirements) : "[]",
        benefits: benefits ? JSON.stringify(benefits) : "[]",
        expiresAt: expiresAt ? new Date(expiresAt) : null, logoUrl,
      },
      include: { company: true },
    });
    return successRes(res, job, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/jobs/:id", async (req, res) => {
  try {
    const job = await prisma.job.findUnique({
      where: { id: req.params.id },
      include: { company: true, applications: true, savedBy: true },
    });
    if (!job) return errorRes(res, "Job not found", 404);
    return successRes(res, job);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/jobs/:id", async (req, res) => {
  try {
    const { title, location, salaryMin, salaryMax, salaryUnit, type, category, description, requirements, benefits, expiresAt, isActive, logoUrl } = req.body;
    const job = await prisma.job.update({
      where: { id: req.params.id },
      data: {
        title, location, salaryMin, salaryMax, salaryUnit, type, category, description,
        requirements: requirements ? JSON.stringify(requirements) : undefined,
        benefits: benefits ? JSON.stringify(benefits) : undefined,
        expiresAt: expiresAt ? new Date(expiresAt) : null, isActive, logoUrl,
      },
    });
    return successRes(res, job);
  } catch (error) {
    return handleError(res, error, "Job not found");
  }
});

app.delete("/api/jobs/:id", async (req, res) => {
  try {
    await prisma.job.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Job deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Job not found");
  }
});

// ============================================
// COMPANIES ROUTES
// ============================================

app.get("/api/companies", async (req, res) => {
  try {
    const companies = await prisma.company.findMany({ include: { jobs: true }, orderBy: { name: "asc" } });
    return successRes(res, companies);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/companies", async (req, res) => {
  try {
    const { name, contactEmail, contactPhone, address, website, description, logoUrl } = req.body;
    if (!name || !contactEmail) {
      return errorRes(res, "Missing required fields", 400);
    }
    const company = await prisma.company.create({
      data: { name, contactEmail, contactPhone, address, website, description, logoUrl },
    });
    return successRes(res, company, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/companies/:id", async (req, res) => {
  try {
    const company = await prisma.company.findUnique({ where: { id: req.params.id }, include: { jobs: true } });
    if (!company) return errorRes(res, "Company not found", 404);
    return successRes(res, company);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/companies/:id", async (req, res) => {
  try {
    const { name, contactEmail, contactPhone, address, website, description, logoUrl, isActive } = req.body;
    const company = await prisma.company.update({
      where: { id: req.params.id },
      data: { name, contactEmail, contactPhone, address, website, description, logoUrl, isActive },
    });
    return successRes(res, company);
  } catch (error) {
    return handleError(res, error, "Company not found");
  }
});

app.delete("/api/companies/:id", async (req, res) => {
  try {
    await prisma.company.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Company deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Company not found");
  }
});

// ============================================
// PROFILES ROUTES
// ============================================

app.get("/api/profiles", async (req, res) => {
  try {
    const profiles = await prisma.candidateProfile.findMany({ include: { user: true }, orderBy: { updatedAt: "desc" } });
    return successRes(res, profiles);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/profiles", async (req, res) => {
  try {
    const { userId, licenseType, licenseNumber, licenseExpiryDate, yearsOfExperience, specializations, preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio } = req.body;
    if (!userId || !licenseType || !licenseNumber) {
      return errorRes(res, "Missing required fields", 400);
    }
    const profile = await prisma.candidateProfile.create({
      data: {
        userId, licenseType, licenseNumber,
        licenseExpiryDate: licenseExpiryDate ? new Date(licenseExpiryDate) : null,
        yearsOfExperience: yearsOfExperience || 0,
        specializations: specializations ? JSON.stringify(specializations) : "[]",
        preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio,
      },
      include: { user: true },
    });
    return successRes(res, profile, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/profiles/:id", async (req, res) => {
  try {
    const profile = await prisma.candidateProfile.findUnique({ where: { id: req.params.id }, include: { user: true } });
    if (!profile) return errorRes(res, "Profile not found", 404);
    return successRes(res, profile);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/profiles/:id", async (req, res) => {
  try {
    const { licenseType, licenseNumber, licenseExpiryDate, yearsOfExperience, specializations, preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio } = req.body;
    const profile = await prisma.candidateProfile.update({
      where: { id: req.params.id },
      data: {
        licenseType, licenseNumber,
        licenseExpiryDate: licenseExpiryDate ? new Date(licenseExpiryDate) : null,
        yearsOfExperience,
        specializations: specializations ? JSON.stringify(specializations) : undefined,
        preferredLocation, employmentType, expectedSalaryMin, expectedSalaryMax, availability, bio,
      },
    });
    return successRes(res, profile);
  } catch (error) {
    return handleError(res, error, "Profile not found");
  }
});

app.delete("/api/profiles/:id", async (req, res) => {
  try {
    await prisma.candidateProfile.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Profile deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Profile not found");
  }
});

// ============================================
// APPLICATIONS ROUTES
// ============================================

app.get("/api/applications", async (req, res) => {
  try {
    const { candidateId, status } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (status) where.status = status;
    const applications = await prisma.application.findMany({
      where,
      include: {
        candidate: { select: { id: true, firstName: true, lastName: true, email: true } },
        job: { include: { company: true } },
      },
      orderBy: { appliedAt: "desc" },
    });
    return successRes(res, applications);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/applications", async (req, res) => {
  try {
    const { candidateId, jobId, coverLetter, resumeUrl } = req.body;
    if (!candidateId || !jobId) {
      return errorRes(res, "Missing required fields", 400);
    }
    const existing = await prisma.application.findUnique({
      where: { candidateId_jobId: { candidateId, jobId } },
    });
    if (existing) {
      return errorRes(res, "Application already exists for this job", 409);
    }
    const application = await prisma.application.create({
      data: { candidateId, jobId, coverLetter, resumeUrl },
      include: { job: { include: { company: true } } },
    });
    return successRes(res, application, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/applications/:id", async (req, res) => {
  try {
    const application = await prisma.application.findUnique({
      where: { id: req.params.id },
      include: {
        candidate: { select: { id: true, firstName: true, lastName: true, email: true } },
        job: { include: { company: true } },
        interviews: true,
      },
    });
    if (!application) return errorRes(res, "Application not found", 404);
    return successRes(res, application);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/applications/:id", async (req, res) => {
  try {
    const { status, coverLetter, resumeUrl, notes } = req.body;
    const application = await prisma.application.update({
      where: { id: req.params.id },
      data: { status, coverLetter, resumeUrl, notes },
    });
    return successRes(res, application);
  } catch (error) {
    return handleError(res, error, "Application not found");
  }
});

app.delete("/api/applications/:id", async (req, res) => {
  try {
    await prisma.application.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Application deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Application not found");
  }
});

// ============================================
// DOCUMENTS ROUTES
// ============================================

app.get("/api/documents", async (req, res) => {
  try {
    const { candidateId, type } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (type) where.type = type;
    const documents = await prisma.document.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { uploadedAt: "desc" },
    });
    return successRes(res, documents);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/documents", async (req, res) => {
  try {
    const { candidateId, type, fileName, fileUrl, fileSize, expiryDate } = req.body;
    if (!candidateId || !type || !fileName || !fileUrl || !fileSize) {
      return errorRes(res, "Missing required fields", 400);
    }
    const document = await prisma.document.create({
      data: { candidateId, type, fileName, fileUrl, fileSize, expiryDate: expiryDate ? new Date(expiryDate) : null },
    });
    return successRes(res, document, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/documents/:id", async (req, res) => {
  try {
    const document = await prisma.document.findUnique({
      where: { id: req.params.id },
      include: { candidate: true },
    });
    if (!document) return errorRes(res, "Document not found", 404);
    return successRes(res, document);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/documents/:id", async (req, res) => {
  try {
    const { status, expiryDate, verifiedBy } = req.body;
    const document = await prisma.document.update({
      where: { id: req.params.id },
      data: {
        status,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
        verifiedBy,
        verifiedAt: status === "VERIFIED" ? new Date() : undefined,
      },
    });
    return successRes(res, document);
  } catch (error) {
    return handleError(res, error, "Document not found");
  }
});

app.delete("/api/documents/:id", async (req, res) => {
  try {
    await prisma.document.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Document deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Document not found");
  }
});

// ============================================
// COMPLIANCE ROUTES
// ============================================

app.get("/api/compliance", async (req, res) => {
  try {
    const { candidateId, category, status } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (category) where.category = category;
    if (status) where.status = status;
    const records = await prisma.complianceRecord.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { submittedAt: "desc" },
    });
    return successRes(res, records);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/compliance", async (req, res) => {
  try {
    const { candidateId, documentType, category, expiryDate, documentId } = req.body;
    if (!candidateId || !documentType || !category) {
      return errorRes(res, "Missing required fields", 400);
    }
    const record = await prisma.complianceRecord.create({
      data: { candidateId, documentType, category, expiryDate: expiryDate ? new Date(expiryDate) : null, documentId },
    });
    return successRes(res, record, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/compliance/:id", async (req, res) => {
  try {
    const record = await prisma.complianceRecord.findUnique({ where: { id: req.params.id } });
    if (!record) return errorRes(res, "Compliance record not found", 404);
    return successRes(res, record);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/compliance/:id", async (req, res) => {
  try {
    const { status, expiryDate, documentId } = req.body;
    const record = await prisma.complianceRecord.update({
      where: { id: req.params.id },
      data: { status, expiryDate: expiryDate ? new Date(expiryDate) : null, documentId },
    });
    return successRes(res, record);
  } catch (error) {
    return handleError(res, error, "Compliance record not found");
  }
});

app.delete("/api/compliance/:id", async (req, res) => {
  try {
    await prisma.complianceRecord.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Compliance record deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Compliance record not found");
  }
});

// ============================================
// INTERVIEWS ROUTES
// ============================================

app.get("/api/interviews", async (req, res) => {
  try {
    const { candidateId, status } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (status) where.status = status;
    const interviews = await prisma.interview.findMany({
      where,
      include: {
        application: { include: { job: { include: { company: true } } } },
        candidate: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { scheduledAt: "asc" },
    });
    return successRes(res, interviews);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/interviews", async (req, res) => {
  try {
    const { applicationId, candidateId, companyId, scheduledAt, type, meetingUrl, notes } = req.body;
    if (!applicationId || !candidateId || !companyId || !scheduledAt || !type) {
      return errorRes(res, "Missing required fields", 400);
    }
    const interview = await prisma.interview.create({
      data: { applicationId, candidateId, companyId, scheduledAt: new Date(scheduledAt), type, meetingUrl, notes },
      include: { application: { include: { job: true } } },
    });
    return successRes(res, interview, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/interviews/:id", async (req, res) => {
  try {
    const interview = await prisma.interview.findUnique({
      where: { id: req.params.id },
      include: {
        application: { include: { job: { include: { company: true } } } },
        candidate: true,
      },
    });
    if (!interview) return errorRes(res, "Interview not found", 404);
    return successRes(res, interview);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/interviews/:id", async (req, res) => {
  try {
    const { scheduledAt, type, status, meetingUrl, notes } = req.body;
    const interview = await prisma.interview.update({
      where: { id: req.params.id },
      data: {
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        type, status, meetingUrl, notes,
      },
    });
    return successRes(res, interview);
  } catch (error) {
    return handleError(res, error, "Interview not found");
  }
});

app.delete("/api/interviews/:id", async (req, res) => {
  try {
    await prisma.interview.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Interview deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Interview not found");
  }
});

// ============================================
// MESSAGES ROUTES
// ============================================

app.get("/api/messages", async (req, res) => {
  try {
    const { senderId, receiverId } = req.query;
    const where: Record<string, unknown> = {};
    if (senderId && receiverId) {
      where.OR = [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ];
    } else if (receiverId) {
      where.receiverId = receiverId;
    }
    const messages = await prisma.message.findMany({
      where,
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { sentAt: "desc" },
    });
    return successRes(res, messages);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/messages", async (req, res) => {
  try {
    const { senderId, receiverId, applicationId, subject, body: messageBody } = req.body;
    if (!senderId || !receiverId || !subject || !messageBody) {
      return errorRes(res, "Missing required fields", 400);
    }
    const message = await prisma.message.create({
      data: { senderId, receiverId, applicationId, subject, body: messageBody },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
    });
    return successRes(res, message, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/messages/:id", async (req, res) => {
  try {
    const message = await prisma.message.findUnique({
      where: { id: req.params.id },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
      },
    });
    if (!message) return errorRes(res, "Message not found", 404);
    return successRes(res, message);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/messages/:id", async (req, res) => {
  try {
    const message = await prisma.message.update({
      where: { id: req.params.id },
      data: { isRead: true, readAt: new Date() },
    });
    return successRes(res, message);
  } catch (error) {
    return handleError(res, error, "Message not found");
  }
});

app.delete("/api/messages/:id", async (req, res) => {
  try {
    await prisma.message.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Message deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Message not found");
  }
});

// ============================================
// ALERTS ROUTES
// ============================================

app.get("/api/alerts", async (req, res) => {
  try {
    const { candidateId, status } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    if (status) where.status = status;
    const alerts = await prisma.jobAlert.findMany({
      where,
      include: { candidate: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    });
    return successRes(res, alerts);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/alerts", async (req, res) => {
  try {
    const { candidateId, keyword, location, frequency } = req.body;
    if (!candidateId || !keyword) {
      return errorRes(res, "Missing required fields", 400);
    }
    const alert = await prisma.jobAlert.create({
      data: { candidateId, keyword, location, frequency: frequency || "DAILY" },
    });
    return successRes(res, alert, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.get("/api/alerts/:id", async (req, res) => {
  try {
    const alert = await prisma.jobAlert.findUnique({ where: { id: req.params.id } });
    if (!alert) return errorRes(res, "Alert not found", 404);
    return successRes(res, alert);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/alerts/:id", async (req, res) => {
  try {
    const { keyword, location, frequency, status } = req.body;
    const alert = await prisma.jobAlert.update({
      where: { id: req.params.id },
      data: { keyword, location, frequency, status },
    });
    return successRes(res, alert);
  } catch (error) {
    return handleError(res, error, "Alert not found");
  }
});

app.delete("/api/alerts/:id", async (req, res) => {
  try {
    await prisma.jobAlert.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Alert deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Alert not found");
  }
});

// ============================================
// NOTIFICATIONS ROUTES
// ============================================

app.get("/api/notifications", async (req, res) => {
  try {
    const { userId, isRead } = req.query;
    const where: Record<string, unknown> = {};
    if (userId) where.userId = userId;
    if (isRead !== undefined) where.isRead = isRead === "true";
    const notifications = await prisma.notification.findMany({
      where,
      include: { user: { select: { id: true, firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    });
    return successRes(res, notifications);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/notifications", async (req, res) => {
  try {
    const { userId, type, title, body: notificationBody, channel } = req.body;
    if (!userId || !type || !title || !notificationBody) {
      return errorRes(res, "Missing required fields", 400);
    }
    const notification = await prisma.notification.create({
      data: { userId, type, title, body: notificationBody, channel: channel || "IN_APP" },
    });
    return successRes(res, notification, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.put("/api/notifications/:id", async (req, res) => {
  try {
    const notification = await prisma.notification.update({
      where: { id: req.params.id },
      data: { isRead: true },
    });
    return successRes(res, notification);
  } catch (error) {
    return handleError(res, error, "Notification not found");
  }
});

app.delete("/api/notifications/:id", async (req, res) => {
  try {
    await prisma.notification.delete({ where: { id: req.params.id } });
    return successRes(res, { message: "Notification deleted successfully" });
  } catch (error) {
    return handleError(res, error, "Notification not found");
  }
});

// ============================================
// SAVED JOBS ROUTES
// ============================================

app.get("/api/saved-jobs", async (req, res) => {
  try {
    const { candidateId } = req.query;
    const where: Record<string, unknown> = {};
    if (candidateId) where.candidateId = candidateId;
    const savedJobs = await prisma.savedJob.findMany({
      where,
      include: {
        job: { include: { company: true } },
        candidate: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { savedAt: "desc" },
    });
    return successRes(res, savedJobs);
  } catch (error) {
    return handleError(res, error);
  }
});

app.post("/api/saved-jobs", async (req, res) => {
  try {
    const { candidateId, jobId } = req.body;
    if (!candidateId || !jobId) {
      return errorRes(res, "Missing required fields", 400);
    }
    const existing = await prisma.savedJob.findUnique({
      where: { candidateId_jobId: { candidateId, jobId } },
    });
    if (existing) {
      return errorRes(res, "Job already saved", 409);
    }
    const savedJob = await prisma.savedJob.create({
      data: { candidateId, jobId },
      include: { job: { include: { company: true } } },
    });
    return successRes(res, savedJob, 201);
  } catch (error) {
    return handleError(res, error);
  }
});

app.delete("/api/saved-jobs/:id", async (req, res) => {
  try {
    const { candidateId, jobId } = req.query;
    if (!candidateId || !jobId) {
      return errorRes(res, "Missing required fields", 400);
    }
    await prisma.savedJob.delete({
      where: { candidateId_jobId: { candidateId: candidateId as string, jobId: jobId as string } },
    });
    return successRes(res, { message: "Job removed from saved" });
  } catch (error) {
    return handleError(res, error, "Saved job not found");
  }
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api/*`);
});
