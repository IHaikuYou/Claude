"use client";

import {
  BarChart3,
  TrendingUp,
  Eye,
  ShoppingCart,
  Mail,
  Users,
} from "lucide-react";

const metrics = [
  {
    label: "Page Views",
    value: "0",
    change: "+0%",
    icon: Eye,
  },
  {
    label: "Total Revenue",
    value: "$0.00",
    change: "+0%",
    icon: ShoppingCart,
  },
  {
    label: "Subscribers",
    value: "0",
    change: "+0%",
    icon: Mail,
  },
  {
    label: "Class Enrollments",
    value: "0",
    change: "+0%",
    icon: Users,
  },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">Analytics</h1>
        <p className="text-white/50 text-sm">
          Track your platform&apos;s performance and growth.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <Icon size={18} className="text-[#C0C0C0]/60" />
                <span className="flex items-center gap-1 text-xs text-green-400/70">
                  <TrendingUp size={12} />
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl font-serif text-white mb-1">
                {metric.value}
              </p>
              <p className="text-xs text-white/40">{metric.label}</p>
            </div>
          );
        })}
      </div>

      <div className="border border-[#C0C0C0]/20 rounded-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 size={20} className="text-[#C0C0C0]" />
          <h2 className="text-xl font-serif text-white">Overview</h2>
        </div>
        <div className="flex flex-col items-center justify-center py-16">
          <BarChart3 size={48} className="text-white/10 mb-4" />
          <p className="text-sm text-white/40 text-center max-w-sm">
            Analytics data will populate as your platform receives traffic and
            transactions. Connect your analytics provider for detailed insights.
          </p>
        </div>
      </div>
    </div>
  );
}
