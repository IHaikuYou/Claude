import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";
import { sendWelcomeEmail } from "@/lib/email";

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();

    // Check if already subscribed
    const { data: existing } = await supabase
      .from("subscribers")
      .select("id, status")
      .eq("email", email.toLowerCase())
      .single();

    if (existing) {
      if (existing.status === "active") {
        return NextResponse.json(
          { error: "Email is already subscribed" },
          { status: 409 }
        );
      }

      // Reactivate unsubscribed/bounced subscriber
      const { error: updateError } = await supabase
        .from("subscribers")
        .update({
          status: "active",
          name: name || null,
          unsubscribed_at: null,
          subscribed_at: new Date().toISOString(),
        })
        .eq("id", existing.id);

      if (updateError) {
        return NextResponse.json(
          { error: "Failed to reactivate subscription" },
          { status: 500 }
        );
      }
    } else {
      const { error: insertError } = await supabase
        .from("subscribers")
        .insert({
          email: email.toLowerCase(),
          name: name || null,
          status: "active",
        });

      if (insertError) {
        return NextResponse.json(
          { error: "Failed to subscribe" },
          { status: 500 }
        );
      }
    }

    // Send welcome email (don't fail the subscription if email fails)
    try {
      await sendWelcomeEmail(email, name);
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError);
    }

    return NextResponse.json(
      { message: "Successfully subscribed" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
