CREATE DATABASE IF NOT EXISTS rbru_service_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rbru_service_db;

CREATE TABLE IF NOT EXISTS service_requests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  requester_name VARCHAR(150) NOT NULL,
  requester_type ENUM('นักศึกษา','อาจารย์','บุคลากร','บุคคลภายนอก') NOT NULL,
  student_or_staff_id VARCHAR(30) NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  department VARCHAR(150) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  details TEXT NOT NULL,
  status ENUM('รอรับเรื่อง','กำลังดำเนินการ','เสร็จสิ้น','ยกเลิก') NOT NULL DEFAULT 'รอรับเรื่อง',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_service_requests_created_at (created_at),
  INDEX idx_service_requests_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
