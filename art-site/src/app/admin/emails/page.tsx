"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
  Mail,
  UserCheck,
  UserX,
  RefreshCw,
} from "lucide-react";

interface Subscriber {
  id: string;
  name: string;
  email: string;
  status: "active" | "unsubscribed";
  subscribed_at: string;
}

interface SubscribersResponse {
  subscribers: Subscriber[];
  total: number;
  active: number;
  unsubscribed: number;
  page: number;
  totalPages: number;
}

const ITEMS_PER_PAGE = 10;

export default function AdminEmailsPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [unsubscribedCount, setUnsubscribedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchSubscribers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: ITEMS_PER_PAGE.toString(),
      });
      if (search) {
        params.set("search", search);
      }
      const response = await fetch(`/api/admin/subscribers?${params}`);
      if (response.ok) {
        const data: SubscribersResponse = await response.json();
        setSubscribers(data.subscribers);
        setTotalCount(data.total);
        setActiveCount(data.active);
        setUnsubscribedCount(data.unsubscribed);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error("Failed to fetch subscribers:", error);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchSubscribers();
  }, [fetchSubscribers]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this subscriber?")) return;
    setDeleting(id);
    try {
      const response = await fetch(`/api/admin/subscribers/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        await fetchSubscribers();
      }
    } catch (error) {
      console.error("Failed to delete subscriber:", error);
    } finally {
      setDeleting(null);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await fetch("/api/admin/subscribers?format=csv");
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "subscribers.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Failed to export CSV:", error);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">
            Email Subscribers
          </h1>
          <p className="text-white/50 text-sm">
            Manage your mailing list subscribers.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchSubscribers}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-[#C0C0C0]/30 rounded-md text-white/70 hover:text-white hover:border-[#C0C0C0] transition-all"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-[#C0C0C0]/10 border border-[#C0C0C0]/30 rounded-md text-[#C0C0C0] hover:bg-[#C0C0C0]/20 hover:border-[#C0C0C0] transition-all"
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <Mail size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Total</span>
          </div>
          <p className="text-2xl font-serif text-white">{totalCount}</p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <UserCheck size={18} className="text-green-400/60" />
            <span className="text-sm text-white/50">Active</span>
          </div>
          <p className="text-2xl font-serif text-white">{activeCount}</p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <UserX size={18} className="text-red-400/60" />
            <span className="text-sm text-white/50">Unsubscribed</span>
          </div>
          <p className="text-2xl font-serif text-white">{unsubscribedCount}</p>
        </div>
      </div>

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
        />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full bg-black border border-[#C0C0C0]/20 rounded-md pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60 transition-colors"
        />
      </div>

      <div className="border border-[#C0C0C0]/20 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#C0C0C0]/20 bg-[#C0C0C0]/5">
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Name
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Email
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Subscribed Date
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
                    <span className="text-sm">Loading subscribers...</span>
                  </div>
                </td>
              </tr>
            ) : subscribers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <p className="text-sm text-white/40">
                    {search
                      ? "No subscribers match your search."
                      : "No subscribers yet."}
                  </p>
                </td>
              </tr>
            ) : (
              subscribers.map((subscriber) => (
                <tr
                  key={subscriber.id}
                  className="hover:bg-[#C0C0C0]/5 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white">
                    {subscriber.name || "N/A"}
                  </td>
                  <td className="px-6 py-4 text-sm text-white/70">
                    {subscriber.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        subscriber.status === "active"
                          ? "bg-green-400/10 text-green-400 border border-green-400/20"
                          : "bg-red-400/10 text-red-400 border border-red-400/20"
                      }`}
                    >
                      {subscriber.status === "active" ? "Active" : "Unsubscribed"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/50">
                    {formatDate(subscriber.subscribed_at)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(subscriber.id)}
                      disabled={deleting === subscriber.id}
                      className="p-2 text-white/30 hover:text-red-400 transition-colors disabled:opacity-50"
                      title="Delete subscriber"
                    >
                      {deleting === subscriber.id ? (
                        <RefreshCw size={14} className="animate-spin" />
                      ) : (
                        <Trash2 size={14} />
                      )}
                    </button>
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
            Page {page} of {totalPages} ({totalCount} total)
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-[#C0C0C0]/20 rounded-md text-white/60 hover:text-white hover:border-[#C0C0C0]/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => {
                  if (totalPages <= 7) return true;
                  if (p === 1 || p === totalPages) return true;
                  if (Math.abs(p - page) <= 1) return true;
                  return false;
                })
                .map((p, i, arr) => {
                  const elements = [];
                  if (i > 0 && arr[i - 1] !== p - 1) {
                    elements.push(
                      <span
                        key={`ellipsis-${p}`}
                        className="px-2 text-white/30 text-sm"
                      >
                        ...
                      </span>
                    );
                  }
                  elements.push(
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 text-sm rounded-md transition-all ${
                        p === page
                          ? "bg-[#C0C0C0]/20 text-[#C0C0C0] border border-[#C0C0C0]/40"
                          : "text-white/50 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {p}
                    </button>
                  );
                  return elements;
                })}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-[#C0C0C0]/20 rounded-md text-white/60 hover:text-white hover:border-[#C0C0C0]/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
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
