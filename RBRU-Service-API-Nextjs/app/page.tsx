 "use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type ServiceRequest = {
  id: number;
  requester_name: string;
  requester_type: string;
  student_or_staff_id: string | null;
  email: string;
  phone: string;
  department: string;
  service_type: string;
  subject: string;
  details: string;
  status: string;
  created_at: string;
};

const initial = {
  requester_name: "", requester_type: "นักศึกษา", student_or_staff_id: "",
  email: "", phone: "", department: "", service_type: "แจ้งซ่อมอุปกรณ์",
  subject: "", details: ""
};

export default function Home() {
  const [form, setForm] = useState(initial);
  const [items, setItems] = useState<ServiceRequest[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const response = await fetch("/api/requests", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "ไม่สามารถโหลดข้อมูลได้");
      setItems(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }, []);

  useEffect(() => { void loadItems(); }, [loadItems]);

  function update(key: keyof typeof initial, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setError("");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "บันทึกข้อมูลไม่สำเร็จ");
      setMessage(`บันทึกคำร้องสำเร็จ เลขที่คำร้อง ${result.data.id}`);
      setForm(initial);
      await loadItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <h1>ระบบคำร้องขอรับบริการภายในมหาวิทยาลัย</h1>
        <p>มหาวิทยาลัยราชภัฏรำไพพรรณี (RBRU) — ตัวอย่างระบบสำหรับนักศึกษา อาจารย์ และบุคลากร</p>
      </header>

      <section className="panel">
        <h2>แบบฟอร์มคำร้องขอรับบริการ</h2>
        <form onSubmit={submit}>
          <div className="grid">
            <div><label>ชื่อ-นามสกุล *</label><input required value={form.requester_name} onChange={e => update("requester_name", e.target.value)} /></div>
            <div><label>ประเภทผู้ยื่นคำร้อง *</label><select value={form.requester_type} onChange={e => update("requester_type", e.target.value)}><option>นักศึกษา</option><option>อาจารย์</option><option>บุคลากร</option><option>บุคคลภายนอก</option></select></div>
            <div><label>รหัสนักศึกษา/รหัสบุคลากร</label><input value={form.student_or_staff_id} onChange={e => update("student_or_staff_id", e.target.value)} /></div>
            <div><label>อีเมล *</label><input type="email" required value={form.email} onChange={e => update("email", e.target.value)} /></div>
            <div><label>หมายเลขโทรศัพท์ *</label><input required value={form.phone} onChange={e => update("phone", e.target.value)} /></div>
            <div><label>คณะ/หน่วยงาน *</label><input required value={form.department} onChange={e => update("department", e.target.value)} /></div>
            <div><label>ประเภทบริการ *</label><select value={form.service_type} onChange={e => update("service_type", e.target.value)}><option>แจ้งซ่อมอุปกรณ์</option><option>ขอใช้ห้อง/สถานที่</option><option>ขอใช้ระบบสารสนเทศ</option><option>ขอเอกสาร/หนังสือรับรอง</option><option>บริการทั่วไป</option></select></div>
            <div><label>หัวข้อคำร้อง *</label><input required value={form.subject} onChange={e => update("subject", e.target.value)} /></div>
            <div className="full"><label>รายละเอียดความต้องการ *</label><textarea required value={form.details} onChange={e => update("details", e.target.value)} /></div>
          </div>
          <p><button disabled={busy}>{busy ? "กำลังบันทึก..." : "ส่งคำร้อง"}</button></p>
        </form>
        {message && <div className="message">{message}</div>}
        {error && <div className="message error">{error}</div>}
      </section>

      <section className="panel">
        <h2>รายการคำร้องทั้งหมด</h2>
        <p><small>ข้อมูลจาก GET /api/requests — แสดงรายการล่าสุดก่อน</small></p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>ผู้ยื่นคำร้อง</th><th>ประเภทบริการ</th><th>หัวข้อ</th><th>สถานะ</th><th>วันที่</th></tr></thead>
            <tbody>
              {items.map(item => <tr key={item.id}><td>{item.id}</td><td>{item.requester_name}</td><td>{item.service_type}</td><td>{item.subject}</td><td>{item.status}</td><td>{new Date(item.created_at).toLocaleString("th-TH")}</td></tr>)}
              {items.length === 0 && <tr><td colSpan={6}>ยังไม่มีข้อมูลคำร้อง</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
