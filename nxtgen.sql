-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 15, 2026 at 09:11 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `nxtgen`
--

-- --------------------------------------------------------

--
-- Table structure for table `blog`
--

CREATE TABLE `blog` (
  `id` int(11) NOT NULL,
  `title` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `filename` varchar(200) DEFAULT NULL,
  `type` varchar(100) DEFAULT NULL,
  `status` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blog`
--

INSERT INTO `blog` (`id`, `title`, `description`, `filename`, `type`, `status`) VALUES
(1, 'gfjjf', 'tdytdydydt', NULL, '1', '1');

-- --------------------------------------------------------

--
-- Table structure for table `employee`
--

CREATE TABLE `employee` (
  `id` int(11) NOT NULL,
  `emp_Id` varchar(100) NOT NULL,
  `name` varchar(100) NOT NULL,
  `gender` varchar(100) NOT NULL,
  `blood_group` varchar(100) NOT NULL,
  `present_address` text NOT NULL,
  `permanent_address` text NOT NULL,
  `police_station` varchar(100) NOT NULL,
  `email_id` varchar(100) NOT NULL,
  `contact_number` varchar(100) NOT NULL,
  `alternate_contact_number` varchar(100) NOT NULL,
  `dob` varchar(100) NOT NULL,
  `religion` varchar(100) NOT NULL,
  `category` varchar(100) NOT NULL,
  `nationality` varchar(100) NOT NULL,
  `marital_status` varchar(100) NOT NULL,
  `aadhaar_number` varchar(100) NOT NULL,
  `pan_number` varchar(100) NOT NULL,
  `voter_card_number` varchar(100) NOT NULL,
  `father_name` varchar(100) NOT NULL,
  `father_mobile_number` varchar(100) NOT NULL,
  `father_occupation` varchar(100) NOT NULL,
  `mother_name` varchar(100) NOT NULL,
  `mother_mobile _number` varchar(100) NOT NULL,
  `mother_occupation` varchar(100) NOT NULL,
  `local_guardian_name` varchar(100) NOT NULL,
  `local_guardian_mobile_number` varchar(100) NOT NULL,
  `bank_account_number` varchar(100) NOT NULL,
  `bank_name` varchar(100) NOT NULL,
  `bank_branch_address` varchar(100) NOT NULL,
  `IFSC_code` varchar(100) NOT NULL,
  `secondary_school_name` varchar(100) NOT NULL,
  `secondary_exam_passout_year` varchar(100) NOT NULL,
  `higher_secondary_school_name` varchar(100) NOT NULL,
  `higher_secondary_stream` varchar(100) NOT NULL,
  `higher_secondary_passout_year` varchar(100) NOT NULL,
  `graduation_college_name` varchar(100) NOT NULL,
  `graduation_stream` varchar(100) NOT NULL,
  `graduation_passout_year` varchar(100) NOT NULL,
  `post_graduation_college_name` varchar(100) NOT NULL,
  `post_graduation_stream` varchar(100) NOT NULL,
  `post_graduation_passout_year` varchar(100) NOT NULL,
  `last_company_name` varchar(100) NOT NULL,
  `date_leaving_last_company` varchar(100) NOT NULL,
  `work_experience_details` varchar(100) NOT NULL,
  `Passport_photo` varchar(100) NOT NULL,
  `birth_certificate` varchar(100) NOT NULL,
  `aadhaar_card_photo` varchar(100) NOT NULL,
  `pan_card_photo` varchar(100) NOT NULL,
  `voter_card_photo` varchar(100) NOT NULL,
  `Bank_passbook_photo` varchar(100) NOT NULL,
  `work_experience_doc` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `subscription`
--

CREATE TABLE `subscription` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `subscription`
--

INSERT INTO `subscription` (`id`, `email`) VALUES
(1, 'dytdtdu@gg,com');

-- --------------------------------------------------------

--
-- Table structure for table `user_contact`
--

CREATE TABLE `user_contact` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `company_name` varchar(200) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `contact_number` varchar(100) NOT NULL,
  `location` varchar(100) NOT NULL,
  `message` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `blog`
--
ALTER TABLE `blog`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `employee`
--
ALTER TABLE `employee`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `subscription`
--
ALTER TABLE `subscription`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_contact`
--
ALTER TABLE `user_contact`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `blog`
--
ALTER TABLE `blog`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `employee`
--
ALTER TABLE `employee`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `subscription`
--
ALTER TABLE `subscription`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_contact`
--
ALTER TABLE `user_contact`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
