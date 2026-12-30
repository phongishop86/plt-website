import { google } from "googleapis";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const LEAD_EMAIL = "phatloctech.ltd@gmail.com";
const SITE_ORIGIN = "https://www.phatloctech.vn";
const FOLLOW_UP_HOURS = 2; // hạn nhân viên phải liên hệ khách

const vnTime = (d: Date) => d.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

type Lead = {
  name: string;
  phone: string;
  email: string;
  service: string;
  note: string;
  source: string;
  consentAt: string;
  dueAt: string;
};

// Giới hạn tần suất theo IP (tốt nhất có thể trên serverless: mỗi instance giữ bộ nhớ riêng)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  return recent.length > RATE_MAX;
}

const clip = (v: unknown, max: number) =>
  (typeof v === "string" ? v : "").trim().slice(0, max);

// Kênh 1: ghi vào Google Sheet (chỉ chạy khi đã cấu hình biến môi trường)
async function saveToSheet(lead: Lead): Promise<boolean> {
  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = process.env;
  if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) return false;

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_CLIENT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ auth, version: "v4" });
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: "Sheet1!A1:J1",
      // RAW: chống chèn công thức (=IMPORTXML…) vào Google Sheet
      valueInputOption: "RAW",
      requestBody: {
        values: [
          [
            vnTime(new Date()),
            lead.name,
            lead.phone,
            lead.service,
            lead.note,
            lead.email,
            lead.source,
            `Đồng ý xử lý dữ liệu: ${lead.consentAt}`,
            "Mới", // I: Trạng thái (nhân viên đổi thành "Đã liên hệ" / "Đã báo giá")
            lead.dueAt, // J: Hạn liên hệ
          ],
        ],
      },
    });
    return true;
  } catch (error) {
    console.error("[contact] Lỗi ghi Google Sheets:", error);
    return false;
  }
}

// Kênh 3 (khuyên dùng, miễn phí): Google Apps Script Web App ghi Sheet và gửi email ngay.
// Cần biến LEAD_WEBHOOK_URL (và LEAD_WEBHOOK_SECRET nếu đặt BI_MAT trong script).
async function sendWebhook(lead: Lead): Promise<boolean> {
  const { LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET } = process.env;
  if (!LEAD_WEBHOOK_URL) return false;
  try {
    const res = await fetch(LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...lead, secret: LEAD_WEBHOOK_SECRET ?? "" }),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => null)) as { success?: unknown; error?: unknown } | null;
    if (!res.ok || !data || data.success !== true) {
      console.error("[contact] Apps Script từ chối:", res.status, data?.error ?? "không rõ lý do");
      return false;
    }
    return true;
  } catch (error) {
    console.error("[contact] Lỗi gọi Apps Script:", error);
    return false;
  }
}

// Kênh 2: gửi email qua FormSubmit (gọi từ máy chủ, có giới hạn thời gian)
async function sendEmail(lead: Lead): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${LEAD_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_ORIGIN,
        Referer: `${SITE_ORIGIN}/`,
      },
      body: JSON.stringify({
        _subject: `[Phát Lộc Tech] Yêu cầu tư vấn mới - ${lead.name} (${lead.phone}) - cần gọi trước ${lead.dueAt}`,
        _template: "table",
        _captcha: "false",
        "Họ và Tên": lead.name,
        "Số điện thoại": lead.phone,
        Email: lead.email || "(không nhập)",
        "Loại dịch vụ quan tâm": lead.service,
        "Chi tiết nhu cầu": lead.note || "(không nhập)",
        "Gửi từ": lead.source,
        "Đồng ý xử lý dữ liệu": lead.consentAt,
        "Hạn liên hệ khách": lead.dueAt,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[contact] FormSubmit trả về", res.status);
      return false;
    }
    // FormSubmit có thể trả 200 nhưng báo chưa kích hoạt / bị từ chối trong nội dung
    const data = (await res.json().catch(() => null)) as { success?: unknown; message?: unknown } | null;
    if (!data || String(data.success) !== "true") {
      console.error("[contact] FormSubmit từ chối:", data?.message ?? "không rõ lý do");
      return false;
    }
    return true;
  } catch (error) {
    console.error("[contact] Lỗi gửi email FormSubmit:", error);
    return false;
  }
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Bạn gửi quá nhiều lần. Vui lòng gọi hotline 0932 685 794." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  // Ô ẩn chống spam: người thật không điền, bot thường điền
  if (clip(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Vui lòng đồng ý với chính sách bảo vệ dữ liệu cá nhân trước khi gửi." },
      { status: 400 }
    );
  }

  const lead: Lead = {
    consentAt: vnTime(new Date()),
    dueAt: vnTime(new Date(Date.now() + FOLLOW_UP_HOURS * 3600_000)),
    name: clip(body.name, 120),
    phone: clip(body.phone, 30),
    email: clip(body.email, 120),
    service: clip(body.service, 120) || "Khác",
    note: clip(body.note, 2000),
    source: clip(body.source, 60) || "website",
  };

  if (!lead.name || !lead.phone) {
    return NextResponse.json(
      { error: "Vui lòng cung cấp Họ tên và Số điện thoại" },
      { status: 400 }
    );
  }
  if (!/^[0-9+().\s-]{8,20}$/.test(lead.phone)) {
    return NextResponse.json(
      { error: "Số điện thoại chưa đúng định dạng" },
      { status: 400 }
    );
  }

  // Chạy song song; chỉ cần 1 kênh thành công là đã nhận được yêu cầu
  const results = await Promise.all([sendWebhook(lead), saveToSheet(lead), sendEmail(lead)]);

  if (!results.some(Boolean)) {
    console.error("[contact] Không kênh nào nhận được yêu cầu:", {
      name: lead.name,
      phone: lead.phone,
      service: lead.service,
      source: lead.source,
    });
    return NextResponse.json(
      { error: "Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
