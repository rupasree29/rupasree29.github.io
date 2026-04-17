-- Vignan Foundation for Science, Technology and Research - Attendance Portal
-- Database Schema for Relational Database (MySQL / PostgreSQL)

-- Create Teachers Table
CREATE TABLE Teachers (
    id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Create Students Table
CREATE TABLE Students (
    reg_no VARCHAR(15) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    year INT NOT NULL CHECK (year BETWEEN 1 AND 4),
    section VARCHAR(1) NOT NULL,
    attendance_percentage DECIMAL(5,2),
    t1_marks INT,
    t2_marks INT,
    t3_marks INT,
    average_marks DECIMAL(5,2),
    counselor_name VARCHAR(100) DEFAULT 'Muraleshwar',
    counselor_phone VARCHAR(15)
);

-- Create Attendance Records Table (For daily tracking)
CREATE TABLE AttendanceRecords (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id VARCHAR(10),
    reg_no VARCHAR(15),
    date DATE NOT NULL,
    period INT NOT NULL CHECK (period BETWEEN 1 AND 6),
    subject VARCHAR(100) NOT NULL,
    is_present BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (teacher_id) REFERENCES Teachers(id),
    FOREIGN KEY (reg_no) REFERENCES Students(reg_no)
);

-- ==========================================
-- Example Data Inserts
-- ==========================================

-- Insert your example Teacher
INSERT INTO Teachers (id, name) VALUES ('2248', 'Murali Sir');
INSERT INTO Teachers (id, name) VALUES ('3328', 'Sameera Ma''am');
INSERT INTO Teachers (id, name) VALUES ('6678', 'Ramesh Sir');
INSERT INTO Teachers (id, name) VALUES ('9929', 'Suresh Sir');
INSERT INTO Teachers (id, name) VALUES ('7777', 'Kavitha Ma''am');
INSERT INTO Teachers (id, name) VALUES ('88898', 'Raju Sir');

-- Insert your example Students
INSERT INTO Students (reg_no, name, year, section, attendance_percentage, t1_marks, t2_marks, t3_marks, average_marks, counselor_phone) 
VALUES ('24FI040062', 'Rupasree', 2, 'A', 85.5, 90, 88, 92, 90.0, '9876543210');

INSERT INTO Students (reg_no, name, year, section, attendance_percentage, t1_marks, t2_marks, t3_marks, average_marks, counselor_phone) 
VALUES ('24FI040054', 'Monica', 2, 'A', 92.0, 85, 89, 94, 89.3, '9123456780');

INSERT INTO Students (reg_no, name, year, section, attendance_percentage, t1_marks, t2_marks, t3_marks, average_marks, counselor_phone) 
VALUES ('24FI040035', 'Srujana', 2, 'A', 78.5, 75, 80, 79, 78.0, '9988776655');

INSERT INTO Students (reg_no, name, year, section, attendance_percentage, t1_marks, t2_marks, t3_marks, average_marks, counselor_phone) 
VALUES ('24FI040593', 'Manognasa', 2, 'B', 88.0, 95, 91, 88, 91.3, '9876123450');

INSERT INTO Students (reg_no, name, year, section, attendance_percentage, t1_marks, t2_marks, t3_marks, average_marks, counselor_phone) 
VALUES ('24FI040362', 'Lakshmi Sri', 2, 'C', 95.5, 98, 96, 99, 97.6, '9998887776');
