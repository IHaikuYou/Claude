import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/db";
import { generateContent } from "@/lib/claude";
import { requireAuth } from "@/lib/auth";
import type { ContentType } from "@/lib/types";

const VALID_CONTENT_TYPES: ContentType[] = [
  "blog",
  "email",
  "social_caption",
  "image_prompt",
  "video_script",
];

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth();

    const body = await request.json();
    const { contentType, theme, customTopic } = body;

    if (!contentType || !VALID_CONTENT_TYPES.includes(contentType)) {
      return NextResponse.json(
        {
          error: `Invalid content type. Must be one of: ${VALID_CONTENT_TYPES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    if (!theme || typeof theme !== "string") {
      return NextResponse.json(
        { error: "Theme is required" },
        { status: 400 }
      );
    }

    const options = await generateContent(
      contentType as ContentType,
      theme,
      customTopic
    );

    const supabase = createServerClient();

    const { data: record, error: insertError } = await supabase
      .from("generated_content")
      .insert({
        content_type: contentType,
        theme,
        generated_content: options.join("\n\n---OPTION---\n\n"),
        options: options.map((opt, idx) => ({
          index: idx,
          content: opt,
        })),
        status: "draft",
        created_by: user.id,
      })
      .select()
      .single();

    if (insertError) {
      return NextResponse.json(
        { error: "Failed to save generated content" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      id: record.id,
      contentType,
      theme,
      options,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "Authentication required") {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }
    console.error("Content generation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
