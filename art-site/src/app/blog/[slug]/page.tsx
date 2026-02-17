import Link from "next/link";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";

interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  featured_image_url: string | null;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

async function getPost(slug: string): Promise<BlogPostData | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/blog-posts/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.post || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    return {
      title: "Post Not Found | Lacey Gregg-Mehojah",
      description: "The requested blog post could not be found.",
    };
  }
  return {
    title: post.seo_title || `${post.title} | Lacey Gregg-Mehojah`,
    description: post.seo_description || post.excerpt,
    keywords: post.seo_keywords || undefined,
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt,
      type: "article",
      publishedTime: post.published_at || undefined,
      images: post.featured_image_url
        ? [{ url: post.featured_image_url }]
        : undefined,
    },
  };
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Draft";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return (
      <section className="pt-28 pb-20 px-6 min-h-screen bg-black">
        <div className="max-w-3xl mx-auto text-center py-20">
          <h1 className="text-4xl font-serif font-light text-white mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-500 mb-8">
            The blog post you are looking for does not exist or has been removed.
          </p>
          <Link
            href="/blog"
            className="text-brand-silver hover:text-white transition-colors border-b border-brand-silver/30 hover:border-white pb-0.5"
          >
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="pt-28 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-block text-sm text-gray-500 hover:text-brand-silver transition-colors mb-8"
        >
          &larr; Back to Blog
        </Link>

        {/* Featured Image */}
        {post.featured_image_url ? (
          <div className="mb-10 rounded-lg overflow-hidden border border-brand-gray-800">
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="w-full h-auto object-cover max-h-[480px]"
            />
          </div>
        ) : (
          <div className="mb-10 w-full h-64 bg-brand-gray-900 rounded-lg border border-brand-gray-800 flex items-center justify-center">
            <span className="text-gray-600 text-sm tracking-wider uppercase">
              Featured Image
            </span>
          </div>
        )}

        {/* Category Badge */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs uppercase tracking-wider text-black bg-brand-silver rounded-full">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-serif font-light text-white leading-tight mb-4">
          {post.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-gray-500 mb-10">
          {formatDate(post.published_at)}
        </p>

        {/* Divider */}
        <div className="h-px w-full bg-brand-gray-800 mb-10" />

        {/* Content */}
        <div className="prose-content">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl font-serif font-light mb-6 text-brand-silver">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl font-serif font-light mb-4 text-brand-silver">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-serif font-light mb-3 text-white">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-gray-300 leading-relaxed mb-4 font-light">
                  {children}
                </p>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-brand-silver pl-4 italic text-gray-400 my-6">
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="text-brand-silver underline hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-2 text-gray-300 mb-4">
                  {children}
                </ol>
              ),
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt || ""}
                  className="rounded-lg my-6 w-full"
                />
              ),
              code: ({ children }) => (
                <code className="bg-brand-gray-800 text-brand-silver px-2 py-1 rounded text-sm">
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre className="bg-brand-gray-800 p-4 rounded-lg overflow-x-auto my-6">
                  {children}
                </pre>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-brand-gray-800">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs text-gray-400 border border-brand-gray-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Back link bottom */}
        <div className="mt-16 pt-8 border-t border-brand-gray-800">
          <Link
            href="/blog"
            className="text-sm text-brand-silver hover:text-white transition-colors border-b border-brand-silver/30 hover:border-white pb-0.5"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </div>
    </article>
  );
}
