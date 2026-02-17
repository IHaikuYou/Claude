import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";

export async function GET() {
  try {
    const supabase = createServerClient();

    const { data: classes, error } = await supabase
      .from("classes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch classes" },
        { status: 500 }
      );
    }

    return NextResponse.json({ classes });
  } catch (error) {
    console.error("Classes fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
