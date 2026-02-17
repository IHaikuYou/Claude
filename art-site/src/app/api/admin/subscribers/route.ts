import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const format = searchParams.get("format");
    const offset = (page - 1) * limit;

    const supabase = createServerClient();

    // CSV export
    if (format === "csv") {
      const { data: allSubscribers } = await supabase
        .from("subscribers")
        .select("*")
        .order("subscribed_at", { ascending: false });

      const rows = (allSubscribers || []).map((s) => ({
        name: s.name || "",
        email: s.email,
        status: s.status,
        subscribed_at: s.subscribed_at,
      }));

      const csv = [
        "Name,Email,Status,Subscribed At",
        ...rows.map(
          (r) => `"${r.name}","${r.email}","${r.status}","${r.subscribed_at}"`
        ),
      ].join("\n");

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": "attachment; filename=subscribers.csv",
        },
      });
    }

    // Build query
    let query = supabase.from("subscribers").select("*", { count: "exact" });

    if (search) {
      query = query.or(
        `name.ilike.%${search}%,email.ilike.%${search}%`
      );
    }

    const { data: subscribers, count } = await query
      .order("subscribed_at", { ascending: false })
      .range(offset, offset + limit - 1);

    // Get status counts
    const { count: activeCount } = await supabase
      .from("subscribers")
      .select("*", { count: "exact", head: true })
      .eq("status", "active");

    const { count: unsubscribedCount } = await supabase
      .from("subscribers")
      .select("*", { count: "exact", head: true })
      .eq("status", "unsubscribed");

    const total = count || 0;

    return NextResponse.json({
      subscribers: subscribers || [],
      total,
      active: activeCount || 0,
      unsubscribed: unsubscribedCount || 0,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
