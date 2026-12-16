import { NextRequest, NextResponse } from "next/server";
import pool from "@/app/lib/db";
import type { RowDataPacket } from "mysql2";

export const runtime = "nodejs";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ success: false, error: "ID ต้องเป็นจำนวนเต็มบวก" }, { status: 400 });
    }
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT id, requester_name, requester_type, student_or_staff_id, email, phone,
       department, service_type, subject, details, status, created_at
       FROM service_requests WHERE id = ? LIMIT 1`, [id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: "ไม่พบข้อมูลคำร้องที่ระบุ" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("GET /api/requests/[id]:", error);
    return NextResponse.json({ success: false, error: "เกิดข้อผิดพลาดในการดึงข้อมูล" }, { status: 500 });
  }
}
