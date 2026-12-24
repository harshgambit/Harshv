import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { success: false, message: "The contact form is not configured yet." },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    const honeypot = String(body.botcheck ?? "").trim();

    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (
      name.length < 2 || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      subject.length < 3 || subject.length > 150 ||
      message.length < 10 || message.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "Please check the form fields and try again." },
        { status: 400 },
      );
    }

    const formData = new FormData();
    formData.set("access_key", accessKey);
    formData.set("name", name);
    formData.set("email", email);
    formData.set("subject", `Portfolio enquiry: ${subject}`);
    formData.set("message", message);
    formData.set("from_name", "Harsh Vardhan Portfolio");

    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
      cache: "no-store",
    });
    const result = await upstream.json();

    if (!upstream.ok || !result.success) {
      return NextResponse.json(
        { success: false, message: "Your message could not be sent. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 400 },
    );
  }
}
