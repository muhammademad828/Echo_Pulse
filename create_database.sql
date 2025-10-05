-- EcoPulse Database Setup Script
-- Run this in MySQL on port 3307

-- Create database
CREATE DATABASE IF NOT EXISTS echo_pulse 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Use the database
USE echo_pulse;

-- Show confirmation
SELECT 'Database echo_pulse created successfully!' AS Status;

-- Show databases
SHOW DATABASES LIKE 'echo_pulse';
