-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 02, 2026 at 12:13 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `home_nursing_portal`
--

-- --------------------------------------------------------

--
-- Table structure for table `applications`
--

CREATE TABLE `applications` (
  `id` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `jobId` varchar(191) NOT NULL,
  `status` enum('APPLIED','UNDER_REVIEW','INTERVIEW_SCHEDULED','OFFERED','REJECTED','WITHDRAWN') NOT NULL DEFAULT 'APPLIED',
  `appliedAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  `coverLetter` text DEFAULT NULL,
  `resumeUrl` varchar(191) DEFAULT NULL,
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `applications`
--

INSERT INTO `applications` (`id`, `candidateId`, `jobId`, `status`, `appliedAt`, `updatedAt`, `coverLetter`, `resumeUrl`, `notes`) VALUES
('cmnh3gc7k0007wb70zx1m2ach', 'cmnh3gc460000wb70wealxarc', 'job_001', 'UNDER_REVIEW', '2026-04-02 06:28:50.000', '2026-04-02 06:28:50.000', 'I am very interested in this position and believe my experience makes me a great fit.', NULL, NULL),
('cmnh3gc7u0009wb70ueq2l16q', 'cmnh3gc4j0001wb704f4dgvie', 'job_002', 'INTERVIEW_SCHEDULED', '2026-04-02 06:28:50.011', '2026-04-02 06:28:50.011', 'I have extensive pediatric experience and would love to join your team.', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `candidate_profiles`
--

CREATE TABLE `candidate_profiles` (
  `id` varchar(191) NOT NULL,
  `userId` varchar(191) NOT NULL,
  `licenseType` enum('RN','LPN','CNA','NP','OTHER') NOT NULL,
  `licenseNumber` varchar(191) NOT NULL,
  `licenseExpiryDate` datetime(3) DEFAULT NULL,
  `yearsOfExperience` int(11) NOT NULL DEFAULT 0,
  `specializations` varchar(191) NOT NULL DEFAULT '[]',
  `preferredLocation` varchar(191) DEFAULT NULL,
  `employmentType` enum('FULL_TIME','PART_TIME','CONTRACT','PER_DIEM') DEFAULT NULL,
  `expectedSalaryMin` double DEFAULT NULL,
  `expectedSalaryMax` double DEFAULT NULL,
  `availability` enum('IMMEDIATE','TWO_WEEKS','ONE_MONTH','FLEXIBLE') DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `profileCompleteness` int(11) NOT NULL DEFAULT 0,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `candidate_profiles`
--

INSERT INTO `candidate_profiles` (`id`, `userId`, `licenseType`, `licenseNumber`, `licenseExpiryDate`, `yearsOfExperience`, `specializations`, `preferredLocation`, `employmentType`, `expectedSalaryMin`, `expectedSalaryMax`, `availability`, `bio`, `profileCompleteness`, `createdAt`, `updatedAt`) VALUES
('cmnh3gc4w0003wb70zfjv5tzd', 'cmnh3gc460000wb70wealxarc', 'RN', 'RN-123456', '2026-12-31 00:00:00.000', 5, '[\"Home Health\",\"Geriatric Care\",\"Wound Care\"]', 'San Francisco, CA', 'FULL_TIME', 55, 65, 'IMMEDIATE', 'Experienced RN seeking home health position', 0, '2026-04-02 06:28:49.904', '2026-04-02 06:28:49.904'),
('cmnh3gc5d0005wb70wbnwz1in', 'cmnh3gc4j0001wb704f4dgvie', 'LPN', 'LPN-789012', '2027-06-30 00:00:00.000', 3, '[\"Pediatrics\",\"Elderly Care\"]', 'Los Angeles, CA', 'PART_TIME', 35, 45, 'TWO_WEEKS', 'Compassionate LPN with pediatric experience', 0, '2026-04-02 06:28:49.922', '2026-04-02 06:28:49.922');

-- --------------------------------------------------------

--
-- Table structure for table `companies`
--

CREATE TABLE `companies` (
  `id` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `contactEmail` varchar(191) NOT NULL,
  `contactPhone` varchar(191) DEFAULT NULL,
  `address` varchar(191) DEFAULT NULL,
  `website` varchar(191) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `logoUrl` varchar(191) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `companies`
--

INSERT INTO `companies` (`id`, `name`, `contactEmail`, `contactPhone`, `address`, `website`, `description`, `logoUrl`, `isActive`, `createdAt`, `updatedAt`) VALUES
('comp_001', 'Premium Care Services', 'hr@premiumcare.com', '+1-555-0201', '123 Healthcare Blvd, San Francisco, CA', 'https://premiumcare.com', 'Leading home healthcare provider in the Bay Area', '', 1, '2026-04-02 06:28:49.938', '2026-04-02 06:28:49.938'),
('comp_002', 'Sunrise Home Health', 'jobs@sunrisehealth.com', '+1-555-0202', '456 Wellness Ave, Los Angeles, CA', 'https://sunrisehealth.com', 'Compassionate home health services', '', 1, '2026-04-02 06:28:49.950', '2026-04-02 06:28:49.950');

-- --------------------------------------------------------

--
-- Table structure for table `compliance_records`
--

CREATE TABLE `compliance_records` (
  `id` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `documentType` varchar(191) NOT NULL,
  `status` enum('PENDING','VALID','CLEAR','EXPIRING_SOON','EXPIRED','COMPLETE') NOT NULL DEFAULT 'PENDING',
  `submittedAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `expiryDate` datetime(3) DEFAULT NULL,
  `documentId` varchar(191) DEFAULT NULL,
  `category` enum('PROFESSIONAL','LEGAL','TRAINING','MEDICAL') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `compliance_records`
--

INSERT INTO `compliance_records` (`id`, `candidateId`, `documentType`, `status`, `submittedAt`, `expiryDate`, `documentId`, `category`) VALUES
('cmnh3gc98000hwb70sgfqmkoa', 'cmnh3gc460000wb70wealxarc', 'RN License', 'VALID', '2026-04-02 06:28:50.060', '2026-12-31 00:00:00.000', NULL, 'PROFESSIONAL'),
('cmnh3gc98000iwb70uzxevlm3', 'cmnh3gc460000wb70wealxarc', 'Background Check', 'CLEAR', '2026-04-02 06:28:50.060', '2026-06-30 00:00:00.000', NULL, 'LEGAL'),
('cmnh3gc98000jwb70tn6spb6w', 'cmnh3gc460000wb70wealxarc', 'CPR Certification', 'VALID', '2026-04-02 06:28:50.060', '2026-09-30 00:00:00.000', NULL, 'TRAINING'),
('cmnh3gc98000kwb70218bq9sh', 'cmnh3gc4j0001wb704f4dgvie', 'LPN License', 'VALID', '2026-04-02 06:28:50.060', '2027-06-30 00:00:00.000', NULL, 'PROFESSIONAL'),
('cmnh3gc98000lwb701cex34nq', 'cmnh3gc4j0001wb704f4dgvie', 'Background Check', 'PENDING', '2026-04-02 06:28:50.060', NULL, NULL, 'LEGAL'),
('cmnh3yfou000hwbqwqkog0pc1', 'cmnh3gc460000wb70wealxarc', 'RN License', 'VALID', '2026-04-02 06:42:54.319', '2026-12-31 00:00:00.000', NULL, 'PROFESSIONAL'),
('cmnh3yfou000iwbqw5fb7dy15', 'cmnh3gc460000wb70wealxarc', 'Background Check', 'CLEAR', '2026-04-02 06:42:54.319', '2026-06-30 00:00:00.000', NULL, 'LEGAL'),
('cmnh3yfou000jwbqwdnac81t6', 'cmnh3gc460000wb70wealxarc', 'CPR Certification', 'VALID', '2026-04-02 06:42:54.319', '2026-09-30 00:00:00.000', NULL, 'TRAINING'),
('cmnh3yfou000kwbqwoocb3rq1', 'cmnh3gc4j0001wb704f4dgvie', 'LPN License', 'VALID', '2026-04-02 06:42:54.319', '2027-06-30 00:00:00.000', NULL, 'PROFESSIONAL'),
('cmnh3yfov000lwbqw2ldhdrjv', 'cmnh3gc4j0001wb704f4dgvie', 'Background Check', 'PENDING', '2026-04-02 06:42:54.319', NULL, NULL, 'LEGAL');

-- --------------------------------------------------------

--
-- Table structure for table `documents`
--

CREATE TABLE `documents` (
  `id` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `type` enum('RESUME','LICENSE','BACKGROUND_CHECK','CERTIFICATION','REFERENCE','OTHER') NOT NULL,
  `fileName` varchar(191) NOT NULL,
  `fileUrl` varchar(191) NOT NULL,
  `fileSize` int(11) NOT NULL,
  `uploadedAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `status` enum('PENDING','VERIFIED','REJECTED','EXPIRING_SOON','EXPIRED') NOT NULL DEFAULT 'PENDING',
  `expiryDate` datetime(3) DEFAULT NULL,
  `verifiedBy` varchar(191) DEFAULT NULL,
  `verifiedAt` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `documents`
--

INSERT INTO `documents` (`id`, `candidateId`, `type`, `fileName`, `fileUrl`, `fileSize`, `uploadedAt`, `status`, `expiryDate`, `verifiedBy`, `verifiedAt`) VALUES
('cmnh3gc8z000ewb70r2c9ayfo', 'cmnh3gc460000wb70wealxarc', 'RESUME', 'john_doe_resume.pdf', '/documents/john_doe_resume.pdf', 245000, '2026-04-02 06:28:50.052', 'VERIFIED', NULL, NULL, NULL),
('cmnh3gc8z000fwb70wxqsnx3i', 'cmnh3gc460000wb70wealxarc', 'LICENSE', 'rn_license.pdf', '/documents/rn_license.pdf', 180000, '2026-04-02 06:28:50.052', 'VERIFIED', '2026-12-31 00:00:00.000', NULL, NULL),
('cmnh3gc8z000gwb70b62rssdc', 'cmnh3gc4j0001wb704f4dgvie', 'RESUME', 'jane_smith_resume.pdf', '/documents/jane_smith_resume.pdf', 220000, '2026-04-02 06:28:50.052', 'PENDING', NULL, NULL, NULL),
('cmnh3yfom000ewbqwjfi3waez', 'cmnh3gc460000wb70wealxarc', 'RESUME', 'john_doe_resume.pdf', '/documents/john_doe_resume.pdf', 245000, '2026-04-02 06:42:54.310', 'VERIFIED', NULL, NULL, NULL),
('cmnh3yfom000fwbqwc2a12v0z', 'cmnh3gc460000wb70wealxarc', 'LICENSE', 'rn_license.pdf', '/documents/rn_license.pdf', 180000, '2026-04-02 06:42:54.310', 'VERIFIED', '2026-12-31 00:00:00.000', NULL, NULL),
('cmnh3yfom000gwbqwrvnb6lzi', 'cmnh3gc4j0001wb704f4dgvie', 'RESUME', 'jane_smith_resume.pdf', '/documents/jane_smith_resume.pdf', 220000, '2026-04-02 06:42:54.310', 'PENDING', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `interviews`
--

CREATE TABLE `interviews` (
  `id` varchar(191) NOT NULL,
  `applicationId` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `companyId` varchar(191) NOT NULL,
  `scheduledAt` datetime(3) NOT NULL,
  `type` enum('VIDEO_CALL','PHONE','IN_PERSON') NOT NULL,
  `status` enum('SCHEDULED','CONFIRMED','COMPLETED','CANCELLED','NO_SHOW') NOT NULL DEFAULT 'SCHEDULED',
  `meetingUrl` varchar(191) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `interviews`
--

INSERT INTO `interviews` (`id`, `applicationId`, `candidateId`, `companyId`, `scheduledAt`, `type`, `status`, `meetingUrl`, `notes`, `createdAt`, `updatedAt`) VALUES
('cmnh3gca0000nwb70qd8xi0qe', 'cmnh3gc7u0009wb70ueq2l16q', 'cmnh3gc4j0001wb704f4dgvie', 'comp_002', '2026-04-10 14:00:00.000', 'VIDEO_CALL', 'CONFIRMED', 'https://zoom.us/j/123456789', NULL, '2026-04-02 06:28:50.088', '2026-04-02 06:28:50.088'),
('cmnh3yfpj000nwbqw3bw2cto4', 'cmnh3gc7u0009wb70ueq2l16q', 'cmnh3gc4j0001wb704f4dgvie', 'comp_002', '2026-04-10 14:00:00.000', 'VIDEO_CALL', 'CONFIRMED', 'https://zoom.us/j/123456789', NULL, '2026-04-02 06:42:54.344', '2026-04-02 06:42:54.344');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` varchar(191) NOT NULL,
  `companyId` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `location` varchar(191) NOT NULL,
  `salaryMin` double NOT NULL,
  `salaryMax` double NOT NULL,
  `salaryUnit` enum('HOURLY','ANNUAL','MONTHLY') NOT NULL DEFAULT 'HOURLY',
  `type` enum('FULL_TIME','PART_TIME','CONTRACT','PER_DIEM') NOT NULL,
  `category` varchar(191) NOT NULL,
  `description` text NOT NULL,
  `requirements` varchar(191) NOT NULL DEFAULT '[]',
  `benefits` varchar(191) NOT NULL DEFAULT '[]',
  `postedAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `expiresAt` datetime(3) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `logoUrl` varchar(191) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `companyId`, `title`, `location`, `salaryMin`, `salaryMax`, `salaryUnit`, `type`, `category`, `description`, `requirements`, `benefits`, `postedAt`, `expiresAt`, `isActive`, `logoUrl`, `createdAt`, `updatedAt`) VALUES
('job_001', 'comp_001', 'Home Health Registered Nurse', 'San Francisco, CA', 55, 65, 'HOURLY', 'FULL_TIME', 'Nursing', 'We are seeking a compassionate RN to provide home health care services to patients in the San Francisco Bay Area.', '[\"Active RN license\",\"2+ years experience\",\"BLS certification\",\"Valid driver\'s license\"]', '[\"Health insurance\",\"401k\",\"Paid time off\",\"Mileage reimbursement\"]', '2026-04-02 06:28:49.966', NULL, 1, '', '2026-04-02 06:28:49.966', '2026-04-02 06:28:49.966'),
('job_002', 'comp_002', 'Pediatric Home Care Nurse', 'Los Angeles, CA', 45, 55, 'HOURLY', 'PART_TIME', 'Pediatrics', 'Looking for an experienced nurse to provide pediatric home care services.', '[\"Active RN or LPN license\",\"Pediatric experience\",\"CPR certification\"]', '[\"Flexible schedule\",\"Health insurance\",\"Continuing education\"]', '2026-04-02 06:28:49.977', NULL, 1, '', '2026-04-02 06:28:49.977', '2026-04-02 06:28:49.977'),
('job_003', 'comp_001', 'Elderly Care Specialist', 'San Francisco, CA', 35, 45, 'HOURLY', 'CONTRACT', 'Elderly Care', 'Provide compassionate care for elderly patients in their homes.', '[\"CNA or LPN license\",\"Geriatric experience\",\"Compassionate nature\"]', '[\"Competitive pay\",\"Flexible hours\"]', '2026-04-02 06:28:49.989', NULL, 1, '', '2026-04-02 06:28:49.989', '2026-04-02 06:28:49.989');

-- --------------------------------------------------------

--
-- Table structure for table `job_alerts`
--

CREATE TABLE `job_alerts` (
  `id` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `keyword` varchar(191) NOT NULL,
  `location` varchar(191) DEFAULT NULL,
  `frequency` enum('INSTANT','DAILY','WEEKLY') NOT NULL DEFAULT 'DAILY',
  `status` enum('ACTIVE','PAUSED') NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  `lastSentAt` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `job_alerts`
--

INSERT INTO `job_alerts` (`id`, `candidateId`, `keyword`, `location`, `frequency`, `status`, `createdAt`, `updatedAt`, `lastSentAt`) VALUES
('cmnh3gca9000owb70lfljclzd', 'cmnh3gc460000wb70wealxarc', 'Home Health RN', 'San Francisco, CA', 'DAILY', 'ACTIVE', '2026-04-02 06:28:50.098', '2026-04-02 06:28:50.098', NULL),
('cmnh3gca9000pwb70t1r11ama', 'cmnh3gc4j0001wb704f4dgvie', 'Pediatric Nurse', 'Los Angeles, CA', 'WEEKLY', 'ACTIVE', '2026-04-02 06:28:50.098', '2026-04-02 06:28:50.098', NULL),
('cmnh3yfqj000owbqwxnfrmio3', 'cmnh3gc460000wb70wealxarc', 'Home Health RN', 'San Francisco, CA', 'DAILY', 'ACTIVE', '2026-04-02 06:42:54.380', '2026-04-02 06:42:54.380', NULL),
('cmnh3yfqj000pwbqwappf6aqj', 'cmnh3gc4j0001wb704f4dgvie', 'Pediatric Nurse', 'Los Angeles, CA', 'WEEKLY', 'ACTIVE', '2026-04-02 06:42:54.380', '2026-04-02 06:42:54.380', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` varchar(191) NOT NULL,
  `senderId` varchar(191) NOT NULL,
  `receiverId` varchar(191) NOT NULL,
  `applicationId` varchar(191) DEFAULT NULL,
  `subject` varchar(191) NOT NULL,
  `body` text NOT NULL,
  `sentAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `readAt` datetime(3) DEFAULT NULL,
  `isRead` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` varchar(191) NOT NULL,
  `userId` varchar(191) NOT NULL,
  `type` enum('APPLICATION_UPDATE','INTERVIEW','MESSAGE','JOB_MATCH','COMPLIANCE_EXPIRY','SYSTEM') NOT NULL,
  `title` varchar(191) NOT NULL,
  `body` text NOT NULL,
  `isRead` tinyint(1) NOT NULL DEFAULT 0,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `channel` enum('EMAIL','SMS','IN_APP') NOT NULL DEFAULT 'IN_APP'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `saved_jobs`
--

CREATE TABLE `saved_jobs` (
  `id` varchar(191) NOT NULL,
  `candidateId` varchar(191) NOT NULL,
  `jobId` varchar(191) NOT NULL,
  `savedAt` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `saved_jobs`
--

INSERT INTO `saved_jobs` (`id`, `candidateId`, `jobId`, `savedAt`) VALUES
('cmnh3gc86000bwb70pqi6ep0a', 'cmnh3gc460000wb70wealxarc', 'job_002', '2026-04-02 06:28:50.023'),
('cmnh3gc8j000dwb70xi7qsws2', 'cmnh3gc4j0001wb704f4dgvie', 'job_001', '2026-04-02 06:28:50.036');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(191) NOT NULL,
  `userId` varchar(191) NOT NULL,
  `token` varchar(191) NOT NULL,
  `expiresAt` datetime(3) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `userId`, `token`, `expiresAt`, `createdAt`) VALUES
('cmnh42two0001wbzgmiwxh3cl', 'cmnh3gc460000wb70wealxarc', 'f8a617f6960ec4394326915d19ecb29d22ee037dd50957ad50d23d948ebb4b36', '2026-04-09 06:46:19.361', '2026-04-02 06:46:19.366');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `passwordHash` varchar(191) NOT NULL,
  `firstName` varchar(191) NOT NULL,
  `lastName` varchar(191) NOT NULL,
  `phone` varchar(191) DEFAULT NULL,
  `avatarUrl` varchar(191) DEFAULT NULL,
  `role` enum('CANDIDATE','EMPLOYER','ADMIN') NOT NULL DEFAULT 'CANDIDATE',
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  `lastLoginAt` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `passwordHash`, `firstName`, `lastName`, `phone`, `avatarUrl`, `role`, `isActive`, `createdAt`, `updatedAt`, `lastLoginAt`) VALUES
('cmnh3gc460000wb70wealxarc', 'john.doe@example.com', 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'John', 'Doe', '+1-555-0101', NULL, 'CANDIDATE', 1, '2026-04-02 06:28:49.878', '2026-04-02 06:46:19.387', '2026-04-02 06:46:19.385'),
('cmnh3gc4j0001wb704f4dgvie', 'jane.smith@example.com', 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'Jane', 'Smith', '+1-555-0102', NULL, 'CANDIDATE', 1, '2026-04-02 06:28:49.891', '2026-04-02 06:28:49.891', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('b214058b-c213-4dc4-a21a-2e57fed1ac3c', 'e126e31557e0642853a6cc4343d8826528545b05292a3589e0baa17f2c89b744', '2026-04-02 06:07:30.054', '20260402060728_init', NULL, NULL, '2026-04-02 06:07:28.394', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `applications`
--
ALTER TABLE `applications`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `applications_candidateId_jobId_key` (`candidateId`,`jobId`),
  ADD KEY `applications_jobId_fkey` (`jobId`);

--
-- Indexes for table `candidate_profiles`
--
ALTER TABLE `candidate_profiles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `candidate_profiles_userId_key` (`userId`);

--
-- Indexes for table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `compliance_records`
--
ALTER TABLE `compliance_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `compliance_records_candidateId_fkey` (`candidateId`);

--
-- Indexes for table `documents`
--
ALTER TABLE `documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `documents_candidateId_fkey` (`candidateId`);

--
-- Indexes for table `interviews`
--
ALTER TABLE `interviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `interviews_applicationId_fkey` (`applicationId`),
  ADD KEY `interviews_candidateId_fkey` (`candidateId`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_companyId_fkey` (`companyId`);

--
-- Indexes for table `job_alerts`
--
ALTER TABLE `job_alerts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `job_alerts_candidateId_fkey` (`candidateId`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `messages_senderId_fkey` (`senderId`),
  ADD KEY `messages_receiverId_fkey` (`receiverId`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_userId_fkey` (`userId`);

--
-- Indexes for table `saved_jobs`
--
ALTER TABLE `saved_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `saved_jobs_candidateId_jobId_key` (`candidateId`,`jobId`),
  ADD KEY `saved_jobs_jobId_fkey` (`jobId`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sessions_token_key` (`token`),
  ADD KEY `sessions_userId_fkey` (`userId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `applications`
--
ALTER TABLE `applications`
  ADD CONSTRAINT `applications_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `applications_jobId_fkey` FOREIGN KEY (`jobId`) REFERENCES `jobs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `candidate_profiles`
--
ALTER TABLE `candidate_profiles`
  ADD CONSTRAINT `candidate_profiles_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `compliance_records`
--
ALTER TABLE `compliance_records`
  ADD CONSTRAINT `compliance_records_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `documents`
--
ALTER TABLE `documents`
  ADD CONSTRAINT `documents_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `interviews`
--
ALTER TABLE `interviews`
  ADD CONSTRAINT `interviews_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `applications` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `interviews_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `jobs`
--
ALTER TABLE `jobs`
  ADD CONSTRAINT `jobs_companyId_fkey` FOREIGN KEY (`companyId`) REFERENCES `companies` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `job_alerts`
--
ALTER TABLE `job_alerts`
  ADD CONSTRAINT `job_alerts_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_receiverId_fkey` FOREIGN KEY (`receiverId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `saved_jobs`
--
ALTER TABLE `saved_jobs`
  ADD CONSTRAINT `saved_jobs_candidateId_fkey` FOREIGN KEY (`candidateId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `saved_jobs_jobId_fkey` FOREIGN KEY (`jobId`) REFERENCES `jobs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `sessions`
--
ALTER TABLE `sessions`
  ADD CONSTRAINT `sessions_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
