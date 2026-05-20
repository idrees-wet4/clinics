import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, service, date, time, message } = body;

    if (!name || !phone || !date) {
      return NextResponse.json({ error: "حقول مطلوبة ناقصة" }, { status: 400 });
    }

    // Mock: log to console in dev, replace with DB/email in production
    console.log("[Appointment] New booking:", { name, phone, service, date, time, message });

    return NextResponse.json({
      success: true,
      message: "تم استلام طلب حجزك بنجاح",
    });
  } catch {
    return NextResponse.json({ error: "خطأ في الخادم" }, { status: 500 });
  }
}
