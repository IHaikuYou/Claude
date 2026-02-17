import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";

export async function GET() {
  try {
    const supabase = createServerClient();

    const { data: prints, error } = await supabase
      .from("prints")
      .select("*")
      .eq("available", true)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch prints" },
        { status: 500 }
      );
    }

    return NextResponse.json({ prints });
  } catch (error) {
    console.error("Prints fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
