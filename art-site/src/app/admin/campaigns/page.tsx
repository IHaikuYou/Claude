"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Send,
  Clock,
  CheckCircle,
  FileText,
  RefreshCw,
  Trash2,
} from "lucide-react";

interface Campaign {
  id: string;
  subject: string;
  status: "draft" | "scheduled" | "sent";
  sent_at: string | null;
  scheduled_for: string | null;
  open_count: number;
  click_count: number;
  created_at: string;
}

const statusConfig = {
  draft: {
    label: "Draft",
    icon: FileText,
    classes: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
  },
  scheduled: {
    label: "Scheduled",
    icon: Clock,
    classes: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  },
  sent: {
    label: "Sent",
    icon: CheckCircle,
    classes: "bg-green-400/10 text-green-400 border-green-400/20",
  },
};

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [form, setForm] = useState({ subject: "", body: "" });
  const [saving, setSaving] = useState(false);

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/campaigns");
      if (res.ok) {
        const data = await res.json();
        setCampaigns(data.campaigns || []);
      }
    } catch (error) {
      console.error("Failed to fetch campaigns:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: form.subject,
          body: form.body,
          status: "draft",
        }),
      });
      if (res.ok) {
        setShowEditor(false);
        setForm({ subject: "", body: "" });
        await fetchCampaigns();
      }
    } catch (error) {
      console.error("Failed to save campaign:", error);
    } finally {
      setSaving(false);
    }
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
          <h1 className="text-3xl font-serif text-white">New Campaign</h1>
          <button
            onClick={() => setShowEditor(false)}
            className="text-sm text-white/60 hover:text-white"
          >
            Cancel
          </button>
        </div>
        <input
          type="text"
          placeholder="Campaign subject line"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
        />
        <textarea
          placeholder="Write your email content..."
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          rows={14}
          className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60 resize-y text-sm"
        />
        <button
          onClick={handleSave}
          disabled={saving || !form.subject}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#C0C0C0] text-black rounded-md font-medium text-sm hover:bg-white transition-colors disabled:opacity-50"
        >
          {saving ? <RefreshCw size={14} className="animate-spin" /> : null}
          Save as Draft
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">
            Email Campaigns
          </h1>
          <p className="text-white/50 text-sm">
            Create and manage email campaigns for your subscribers.
          </p>
        </div>
        <button
          onClick={() => setShowEditor(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#C0C0C0] text-black rounded-md text-sm font-medium hover:bg-white transition-colors"
        >
          <Plus size={14} />
          New Campaign
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-white/40">
          <RefreshCw size={16} className="animate-spin mr-2" />
          <span className="text-sm">Loading campaigns...</span>
        </div>
      ) : campaigns.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[#C0C0C0]/20 rounded-lg">
          <Send size={40} className="text-white/20 mb-4" />
          <h2 className="text-lg font-serif text-white/60 mb-2">
            No campaigns yet
          </h2>
          <p className="text-sm text-white/40 text-center max-w-sm">
            Create your first email campaign to engage with your subscribers.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign) => {
            const config = statusConfig[campaign.status];
            const Icon = config.icon;
            return (
              <div
                key={campaign.id}
                className="flex items-center gap-4 p-5 border border-[#C0C0C0]/20 rounded-lg hover:border-[#C0C0C0]/40 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm text-white font-medium truncate">
                    {campaign.subject}
                  </h3>
                  <p className="text-xs text-white/40 mt-1">
                    Created {formatDate(campaign.created_at)}
                    {campaign.sent_at &&
                      ` · Sent ${formatDate(campaign.sent_at)}`}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.classes}`}
                >
                  <Icon size={12} />
                  {config.label}
                </span>
                {campaign.status === "sent" && (
                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span>{campaign.open_count} opens</span>
                    <span>{campaign.click_count} clicks</span>
                  </div>
                )}
                <button className="p-2 text-white/30 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
