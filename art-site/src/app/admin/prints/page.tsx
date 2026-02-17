"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Image,
  DollarSign,
  Package,
  Trash2,
} from "lucide-react";

interface Print {
  id: string;
  title: string;
  series: string;
  year: number;
  price: number;
  quantity_limited: number | null;
  quantity_sold: number;
  available: boolean;
  image_url: string;
  created_at: string;
}

export default function AdminPrintsPage() {
  const [prints, setPrints] = useState<Print[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPrints = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/prints");
      if (res.ok) {
        const data = await res.json();
        setPrints(data.prints || []);
      }
    } catch (error) {
      console.error("Failed to fetch prints:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrints();
  }, [fetchPrints]);

  const filtered = prints.filter(
    (p) =>
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.series.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">
            Print Inventory
          </h1>
          <p className="text-white/50 text-sm">
            {prints.length} print{prints.length !== 1 ? "s" : ""} in inventory
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#C0C0C0] text-black rounded-md text-sm font-medium hover:bg-white transition-colors">
          <Plus size={14} />
          Add Print
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <Image size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Total Prints</span>
          </div>
          <p className="text-2xl font-serif text-white">{prints.length}</p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <Package size={18} className="text-green-400/60" />
            <span className="text-sm text-white/50">Available</span>
          </div>
          <p className="text-2xl font-serif text-white">
            {prints.filter((p) => p.available).length}
          </p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Total Sold</span>
          </div>
          <p className="text-2xl font-serif text-white">
            {prints.reduce((sum, p) => sum + p.quantity_sold, 0)}
          </p>
        </div>
      </div>

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
        />
        <input
          type="text"
          placeholder="Search prints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-black border border-[#C0C0C0]/20 rounded-md pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-white/40">
          <RefreshCw size={16} className="animate-spin mr-2" />
          <span className="text-sm">Loading prints...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[#C0C0C0]/20 rounded-lg">
          <Image size={40} className="text-white/20 mb-4" />
          <h2 className="text-lg font-serif text-white/60 mb-2">
            {search ? "No matching prints" : "No prints yet"}
          </h2>
          <p className="text-sm text-white/40 text-center max-w-sm">
            Add limited edition prints to your shop inventory.
          </p>
        </div>
      ) : (
        <div className="border border-[#C0C0C0]/20 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#C0C0C0]/20 bg-[#C0C0C0]/5">
                <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Print
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Series
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Price
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Stock
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C0C0C0]/10">
              {filtered.map((print) => (
                <tr
                  key={print.id}
                  className="hover:bg-[#C0C0C0]/5 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white">
                    {print.title}
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">
                    {print.series}
                  </td>
                  <td className="px-6 py-4 text-sm text-white">
                    ${(print.price / 100).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">
                    {print.quantity_limited !== null
                      ? `${print.quantity_sold}/${print.quantity_limited}`
                      : `${print.quantity_sold} sold`}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        print.available
                          ? "bg-green-400/10 text-green-400 border border-green-400/20"
                          : "bg-red-400/10 text-red-400 border border-red-400/20"
                      }`}
                    >
                      {print.available ? "Available" : "Sold Out"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-white/30 hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
