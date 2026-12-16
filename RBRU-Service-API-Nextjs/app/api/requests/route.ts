import { NextRequest, NextResponse } from "next/server";
import pool from "@/app/lib/db";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

export const runtime = "nodejs";

const allowedRequesterTypes = ["นักศึกษา", "อาจารย์", "บุคลากร", "บุคคลภายนอก"];
const allowedServiceTypes = [
  "แจ้งซ่อมอุปกรณ์", "ขอใช้ห้อง/สถานที่", "ขอใช้ระบบสารสนเทศ",
  "ขอเอกสาร/หนังสือรับรอง", "บริการทั่วไป"
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const required = ["requester_name", "requester_type", "email", "phone", "department", "service_type", "subject", "details"];
    const missing = required.filter((key) => !String(body[key] ?? "").trim());
    if (missing.length) {
      return NextResponse.json({ success: false, error: "กรุณากรอกข้อมูลที่จำเป็นให้ครบ", missing_fields: missing }, { status: 400 });
    }
    if (!allowedRequesterTypes.includes(body.requester_type) || !allowedServiceTypes.includes(body.service_type)) {
      return NextResponse.json({ success: false, error: "ประเภทผู้ยื่นคำร้องหรือประเภทบริการไม่ถูกต้อง" }, { status: 400 });
    }
    const email = String(body.email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "รูปแบบอีเมลไม่ถูกต้อง" }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO service_requests
      (requester_name, requester_type, student_or_staff_id, email, phone, department, service_type, subject, details)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(body.requester_name).trim(), body.requester_type,
        body.student_or_staff_id ? String(body.student_or_staff_id).trim() : null,
        email, String(body.phone).trim(), String(body.department).trim(),
        body.service_type, String(body.subject).trim(), String(body.details).trim()
      ]
    );
    return NextResponse.json({
      success: true,
      message: "บันทึกคำร้องสำเร็จ",
      data: { id: result.insertId, status: "รอรับเรื่อง" }
    }, { status: 201 });
  } catch (error) {
    console.error("POST /api/requests:", error);
    return NextResponse.json({ success: false, error: "ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, requester_name, requester_type, student_or_staff_id, email, phone,
       department, service_type, subject, details, status, created_at
       FROM service_requests ORDER BY created_at DESC`
    );
    return NextResponse.json({ success: true, total: rows.length, data: rows });
  } catch (error) {
    console.error("GET /api/requests:", error);
    return NextResponse.json({ success: false, error: "ไม่สามารถดึงข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล" }, { status: 500 });
  }
}
