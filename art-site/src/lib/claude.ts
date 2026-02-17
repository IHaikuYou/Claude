import Anthropic from "@anthropic-ai/sdk";
import type { ContentType } from "./types";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const ARTIST_CONTEXT = `You are a content creation assistant for Lacey Gregg-Mehojah, a female artist-therapist.
Her practice spans 5 branches: Flower Series (trauma/resilience), Colors of My Soul (inner landscape),
Landscape Paintings (witnessing place), Digital Photography (seeing/vision), and Artistic Investigations in Technology (systems/ethics/code).
She is trained in art therapy, women's studies, and psychology. Her work centers on witnessing, honoring, and transforming difficult experiences.
Her brand is professional, minimalist, contemporary—not traditional. She uses black backgrounds with silver accents.
Write in her voice: thoughtful, grounded, professional but warm, informed by trauma-informed practice.`;

const CONTENT_PROMPTS: Record<ContentType, string> = {
  blog: `Write a blog post for an artist website. Include a compelling title, SEO-friendly content,
and a thoughtful conclusion. Format with clear paragraphs. Target 600-900 words.`,
  email: `Write an email newsletter for art collectors and followers. Include a subject line,
warm greeting, main content about the topic, and a clear call-to-action. Keep it personal and engaging.`,
  social_caption: `Write an Instagram/social media caption. Keep it concise but meaningful.
Include relevant hashtags. Capture the essence of the artwork or topic in a way that invites engagement.`,
  image_prompt: `Write a detailed art description/prompt that captures the essence of the work.
Include references to technique, color palette, emotional resonance, and conceptual framework.
This will be used for portfolio descriptions and alt text.`,
  video_script: `Write a script for a short painting process video (2-3 minutes). Include narration
that weaves together the technical process with the conceptual and emotional dimensions of the work.
Keep the tone contemplative and honest.`,
};

export async function generateContent(
  contentType: ContentType,
  theme: string,
  customTopic?: string
): Promise<string[]> {
  const prompt = `${CONTENT_PROMPTS[contentType]}

Theme/Pillar: ${theme}
${customTopic ? `Specific Topic: ${customTopic}` : ""}

Generate 3 distinct options. Separate each option with "---OPTION---".
Each option should take a slightly different angle or approach while staying true to the artist's voice and mission.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: ARTIST_CONTEXT,
    messages: [{ role: "user", content: prompt }],
  });

  const responseText = message.content
    .filter((block) => block.type === "text")
    .map((block) => {
      if (block.type === "text") return block.text;
      return "";
    })
    .join("");

  const options = responseText
    .split("---OPTION---")
    .map((opt) => opt.trim())
    .filter((opt) => opt.length > 0);

  return options.length > 0 ? options : [responseText];
}

export async function generateSEOKeywords(title: string, content: string): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Generate 5-8 SEO keywords for this blog post. Return only comma-separated keywords.
Title: ${title}
Content preview: ${content.substring(0, 500)}`,
      },
    ],
  });

  const text = message.content.find((block) => block.type === "text");
  return text && text.type === "text" ? text.text : "";
}
