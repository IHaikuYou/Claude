import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = (page - 1) * limit;

    const supabase = createServerClient();

    const { data: campaigns, count } = await supabase
      .from("email_campaigns")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    return NextResponse.json({
      campaigns: campaigns || [],
      total: count || 0,
      page,
      totalPages: Math.ceil((count || 0) / limit),
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { subject, body: campaignBody, status } = body;

    const supabase = createServerClient();

    const { data: campaign, error } = await supabase
      .from("email_campaigns")
      .insert({
        subject: subject || "Untitled Campaign",
        body_html: campaignBody || "",
        body_text: campaignBody?.replace(/<[^>]*>/g, "") || "",
        status: status || "draft",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ campaign });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
