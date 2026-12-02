import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(3000),
  honeypot: z.string().optional(), // Anti-spam trap
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, message, honeypot } = result.data;

    // Honeypot spam trap: if filled, quietly return success without dispatching
    if (honeypot && honeypot.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Message dispatched successfully.",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(resendApiKey);

        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: "neeraj140805@gmail.com",
          replyTo: email,
          subject: `⚡ AI Portfolio Contact from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        });

        return NextResponse.json({
          success: true,
          message: "Message delivered directly to Neeraj's inbox via Resend!",
        });
      } catch (err: any) {
        console.error("Resend API error:", err);
      }
    }

    // Friendly local fallback when no Resend key is configured yet
    console.log(`[Contact Form Received] From: ${name} <${email}>: ${message}`);

    return NextResponse.json({
      success: true,
      message: "Message received! (Running in demo mode; add RESEND_API_KEY in .env.local for live email delivery)",
    });
  } catch (error: any) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to transmit message." },
      { status: 500 }
    );
  }
}
