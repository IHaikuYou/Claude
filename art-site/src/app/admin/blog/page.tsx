"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  excerpt: string;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "Practice",
    published: false,
  });
  const [saving, setSaving] = useState(false);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "20",
      });
      if (search) params.set("search", search);
      const res = await fetch(`/api/admin/blog?${params}`);
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const url = editingPost
        ? `/api/admin/blog/${editingPost.id}`
        : "/api/admin/blog";
      const method = editingPost ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setShowEditor(false);
        setEditingPost(null);
        setForm({
          title: "",
          content: "",
          excerpt: "",
          category: "Practice",
          published: false,
        });
        await fetchPosts();
      }
    } catch (error) {
      console.error("Failed to save post:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
      if (res.ok) await fetchPosts();
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  const handleTogglePublish = async (post: BlogPost) => {
    try {
      await fetch(`/api/admin/blog/${post.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          published: !post.published,
          published_at: !post.published ? new Date().toISOString() : null,
        }),
      });
      await fetchPosts();
    } catch (error) {
      console.error("Failed to toggle publish:", error);
    }
  };

  const openNewPost = () => {
    setEditingPost(null);
    setForm({
      title: "",
      content: "",
      excerpt: "",
      category: "Practice",
      published: false,
    });
    setShowEditor(true);
  };

  const formatDate = (d: string | null) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (showEditor) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif text-white">
            {editingPost ? "Edit Post" : "New Blog Post"}
          </h1>
          <button
            onClick={() => setShowEditor(false)}
            className="text-sm text-white/60 hover:text-white"
          >
            Cancel
          </button>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Post title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
          />
          <input
            type="text"
            placeholder="Excerpt"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#C0C0C0]/60"
          >
            {[
              "Practice",
              "Women Artists",
              "Tech+Art",
              "Social Justice",
              "Process",
              "Theory",
              "Witness",
            ].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <textarea
            placeholder="Write your post content in Markdown..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={16}
            className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60 resize-y font-mono text-sm"
          />
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({ ...form, published: e.target.checked })
                }
                className="rounded"
              />
              Publish immediately
            </label>
            <button
              onClick={handleSave}
              disabled={saving || !form.title}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#C0C0C0] text-black rounded-md font-medium text-sm hover:bg-white transition-colors disabled:opacity-50"
            >
              {saving ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : null}
              {editingPost ? "Update Post" : "Create Post"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">Blog Posts</h1>
          <p className="text-white/50 text-sm">
            {total} post{total !== 1 ? "s" : ""} total
          </p>
        </div>
        <button
          onClick={openNewPost}
          className="flex items-center gap-2 px-4 py-2 bg-[#C0C0C0] text-black rounded-md text-sm font-medium hover:bg-white transition-colors"
        >
          <Plus size={14} />
          New Post
        </button>
      </div>

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
        />
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full bg-black border border-[#C0C0C0]/20 rounded-md pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
        />
      </div>

      <div className="border border-[#C0C0C0]/20 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#C0C0C0]/20 bg-[#C0C0C0]/5">
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Title
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Category
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Date
              </th>
              <th className="text-right px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C0C0C0]/10">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <div className="flex items-center justify-center gap-2 text-white/40">
                    <RefreshCw size={16} className="animate-spin" />
                    <span className="text-sm">Loading posts...</span>
                  </div>
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <FileText
                    size={24}
                    className="mx-auto text-white/20 mb-2"
                  />
                  <p className="text-sm text-white/40">
                    {search ? "No posts match your search." : "No posts yet."}
                  </p>
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr
                  key={post.id}
                  className="hover:bg-[#C0C0C0]/5 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white">
                    {post.title}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded-full bg-[#C0C0C0]/10 text-[#C0C0C0] border border-[#C0C0C0]/20">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        post.published
                          ? "bg-green-400/10 text-green-400 border border-green-400/20"
                          : "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/50">
                    {formatDate(post.published_at || post.created_at)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleTogglePublish(post)}
                        className="p-2 text-white/30 hover:text-white transition-colors"
                        title={
                          post.published ? "Unpublish" : "Publish"
                        }
                      >
                        {post.published ? (
                          <EyeOff size={14} />
                        ) : (
                          <Eye size={14} />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 text-white/30 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-white/40">
            Page {page} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-[#C0C0C0]/20 rounded-md text-white/60 hover:text-white disabled:opacity-30"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-[#C0C0C0]/20 rounded-md text-white/60 hover:text-white disabled:opacity-30"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
