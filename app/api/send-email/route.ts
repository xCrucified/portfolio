import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_LENGTH = { name: 100, email: 254, message: 5000 };

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const name = clean(body?.name, MAX_LENGTH.name).replace(/\s+/g, " ");
    const email = clean(body?.email, MAX_LENGTH.email);
    const message = clean(body?.message, MAX_LENGTH.message);

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY!);

    // Plain text, so nothing a visitor types can be rendered as HTML.
    // Resend reports failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: process.env.oemail!,
      to: process.env.email!,
      subject: `Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Send email error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
