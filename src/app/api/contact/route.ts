import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Log message server-side (useful for Vercel Serverless function logs)
    console.log("[Contact Form Message Received]:", {
      name,
      email,
      subject: subject || "Portfolio Ingestion Message",
      message,
      timestamp: new Date().toISOString(),
    });

    // If Resend or other webhook key is provided via env, we can send it here:
    // e.g. process.env.RESEND_API_KEY ...

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been transmitted successfully.",
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Error processing contact submission:", err);
    return NextResponse.json(
      { error: "Internal server error. Please try using direct email." },
      { status: 500 }
    );
  }
}
