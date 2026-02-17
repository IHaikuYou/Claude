"use client";

import { useState } from "react";
import { Archive, Upload, Search, Grid, List, Image } from "lucide-react";

const SERIES_OPTIONS = [
  { value: "all", label: "All Series" },
  { value: "flower", label: "Flower Series" },
  { value: "soul", label: "Colors of My Soul" },
  { value: "landscape", label: "Landscape Paintings" },
  { value: "photography", label: "Digital Photography" },
  { value: "tech", label: "Artistic Investigations" },
];

const FILE_TYPES = [
  { value: "all", label: "All Types" },
  { value: "image", label: "Images" },
  { value: "video", label: "Videos" },
  { value: "document", label: "Documents" },
];

export default function AdminArchivePage() {
  const [search, setSearch] = useState("");
  const [series, setSeries] = useState("all");
  const [fileType, setFileType] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">
            Asset Archive
          </h1>
          <p className="text-white/50 text-sm">
            Manage your artwork, photos, and documents.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#C0C0C0] text-black rounded-md text-sm font-medium hover:bg-white transition-colors">
          <Upload size={14} />
          Upload Asset
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
          />
          <input
            type="text"
            placeholder="Search assets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black border border-[#C0C0C0]/20 rounded-md pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
          />
        </div>
        <select
          value={series}
          onChange={(e) => setSeries(e.target.value)}
          className="bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C0C0C0]/60"
        >
          {SERIES_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
          className="bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C0C0C0]/60"
        >
          {FILE_TYPES.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="flex border border-[#C0C0C0]/20 rounded-md overflow-hidden">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2.5 transition-colors ${
              viewMode === "grid"
                ? "bg-[#C0C0C0]/20 text-[#C0C0C0]"
                : "text-white/40 hover:text-white"
            }`}
          >
            <Grid size={16} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2.5 transition-colors ${
              viewMode === "list"
                ? "bg-[#C0C0C0]/20 text-[#C0C0C0]"
                : "text-white/40 hover:text-white"
            }`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[#C0C0C0]/20 rounded-lg">
        <Archive size={40} className="text-white/20 mb-4" />
        <h2 className="text-lg font-serif text-white/60 mb-2">
          No assets yet
        </h2>
        <p className="text-sm text-white/40 mb-6 text-center max-w-sm">
          Upload artwork, photography, and documents to build your digital
          archive.
        </p>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#C0C0C0]/10 border border-[#C0C0C0]/30 rounded-md text-[#C0C0C0] text-sm hover:bg-[#C0C0C0]/20 transition-colors">
          <Upload size={14} />
          Upload Your First Asset
        </button>
      </div>
    </div>
  );
}
