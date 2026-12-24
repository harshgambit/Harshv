import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { success: false, message: "The contact form is not configured yet." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid form submission. Please try again." },
      { status: 400 },
    );
  }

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
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || email.length > 254 ||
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

  let upstream: Response;
  let responseText: string;
  try {
    upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
      cache: "no-store",
    });
    responseText = await upstream.text();
  } catch (error) {
    console.error("[contact] Web3Forms request failed:", error);
    return NextResponse.json(
      { success: false, message: "The email service could not be reached. Please try again later." },
      { status: 502 },
    );
  }

  let result: { success?: boolean; message?: string };
  try {
    result = JSON.parse(responseText);
  } catch {
    console.error("[contact] Web3Forms returned a non-JSON response:", {
      status: upstream.status,
      response: responseText.slice(0, 500),
    });
    return NextResponse.json(
      { success: false, message: "The email service returned an unexpected response. Please try again later." },
      { status: 502 },
    );
  }

  if (!upstream.ok || !result.success) {
    console.error("[contact] Web3Forms rejected the submission:", {
      status: upstream.status,
      message: result.message ?? "No error message returned",
    });
    return NextResponse.json(
      {
        success: false,
        message: result.message || "The email service rejected this enquiry. Please try again later.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
