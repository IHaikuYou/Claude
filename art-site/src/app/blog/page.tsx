"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Calendar, Tag } from "lucide-react";
import type { BlogPost } from "@/lib/types";
import { BLOG_CATEGORIES } from "@/lib/types";

const POSTS_PER_PAGE = 6;

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "All") params.set("category", category);
      if (search.trim()) params.set("search", search.trim());
      params.set("page", String(page));
      params.set("limit", String(POSTS_PER_PAGE));

      const res = await fetch(`/api/blog-posts?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
        setTotalPages(data.totalPages || 1);
      } else {
        setPosts([]);
        setTotalPages(1);
      }
    } catch {
      setPosts([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [category, search, page]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    setPage(1);
  }, [category, search]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Draft";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
    }),
  };

  return (
    <section className="pt-28 pb-20 px-6 min-h-screen bg-black" aria-labelledby="blog-heading">
      <div className="max-w-6xl mx-auto">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 id="blog-heading" className="text-5xl md:text-6xl font-serif font-light tracking-wide text-white">
            Blog
          </h1>
          <div className="mt-3 h-px w-24 bg-brand-silver" aria-hidden="true" />
        </motion.div>

        {/* Search & Filters */}
        <div className="mb-10 space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <label htmlFor="blog-search" className="sr-only">
              Search blog posts
            </label>
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-silver pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-gray-900 border border-brand-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:ring-1 focus:ring-brand-silver focus:border-brand-silver transition"
            />
          </div>

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter posts by category"
            className="flex flex-wrap gap-2"
          >
            <button
              onClick={() => setCategory("All")}
              aria-pressed={category === "All"}
              className={`px-4 py-1.5 rounded-full text-sm border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                category === "All"
                  ? "bg-brand-silver text-black border-brand-silver"
                  : "bg-transparent text-gray-400 border-brand-gray-700 hover:border-brand-silver hover:text-white"
              }`}
            >
              All
            </button>
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`px-4 py-1.5 rounded-full text-sm border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  category === cat
                    ? "bg-brand-silver text-black border-brand-silver"
                    : "bg-transparent text-gray-400 border-brand-gray-700 hover:border-brand-silver hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Post Grid — aria-live announces result changes to screen readers */}
        <div aria-live="polite" aria-atomic="false">
          {loading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              aria-label="Loading blog posts"
              aria-busy="true"
            >
              {Array.from({ length: POSTS_PER_PAGE }).map((_, i) => (
                <div
                  key={i}
                  className="bg-brand-gray-900 border border-brand-gray-800 rounded-lg p-6 animate-pulse"
                  aria-hidden="true"
                >
                  <div className="h-4 bg-brand-gray-800 rounded w-20 mb-4" />
                  <div className="h-6 bg-brand-gray-800 rounded w-full mb-3" />
                  <div className="h-4 bg-brand-gray-800 rounded w-full mb-2" />
                  <div className="h-4 bg-brand-gray-800 rounded w-3/4 mb-6" />
                  <div className="h-4 bg-brand-gray-800 rounded w-28" />
                </div>
              ))}
            </div>
          ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, i) => (
                <motion.article
                  key={post.id}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  className="group bg-brand-gray-900 border border-brand-gray-800 rounded-lg p-6 hover:border-brand-silver/50 transition-all duration-300"
                  aria-labelledby={`post-title-${post.id}`}
                >
                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <Tag size={12} className="text-brand-silver" aria-hidden="true" />
                    <span className="text-xs uppercase tracking-wider text-brand-silver">
                      {post.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h2
                    id={`post-title-${post.id}`}
                    className="text-xl font-serif font-light text-white mb-3 group-hover:text-brand-silver transition-colors line-clamp-2"
                  >
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-400 font-light leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Date */}
                  <div className="flex items-center gap-2 mb-5">
                    <Calendar size={12} className="text-gray-500" aria-hidden="true" />
                    <time
                      dateTime={post.published_at ?? undefined}
                      className="text-xs text-gray-500"
                    >
                      {formatDate(post.published_at)}
                    </time>
                  </div>

                  {/* Read Link */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-block text-sm text-brand-silver hover:text-white transition-colors border-b border-brand-silver/30 hover:border-white pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded"
                    aria-label={`Read full post: ${post.title}`}
                  >
                    Read Full Post
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-20"
            >
              <h2 className="text-2xl font-serif font-light text-white mb-3">
                No posts yet
              </h2>
              <p className="text-gray-500 max-w-md mx-auto">
                New writing on practice, process, healing, and art is coming soon.
                Check back for reflections from the studio.
              </p>
            </motion.div>
          )}
        </div>

        {/* Pagination */}
        {!loading && posts.length > 0 && totalPages > 1 && (
          <nav
            className="mt-12 flex items-center justify-center gap-4"
            aria-label="Blog pagination"
          >
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              aria-label="Go to previous page"
              className="px-5 py-2 text-sm border border-brand-gray-700 rounded-lg text-gray-400 hover:border-brand-silver hover:text-white transition disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-brand-gray-700 disabled:hover:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Previous
            </button>
            <span className="text-sm text-gray-500" aria-live="polite" aria-atomic="true">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              aria-label="Go to next page"
              className="px-5 py-2 text-sm border border-brand-gray-700 rounded-lg text-gray-400 hover:border-brand-silver hover:text-white transition disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-brand-gray-700 disabled:hover:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
