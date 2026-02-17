"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  FileText,
  Archive,
  BookOpen,
  Image,
  DollarSign,
  PenLine,
  Sparkles,
  Send,
  Upload,
  Clock,
  TrendingUp,
} from "lucide-react";

const statsCards = [
  {
    label: "Total Subscribers",
    value: "0",
    icon: Mail,
    href: "/admin/emails",
  },
  {
    label: "Blog Posts",
    value: "0",
    icon: FileText,
    href: "/admin/blog",
  },
  {
    label: "Assets Archived",
    value: "0",
    icon: Archive,
    href: "/admin/archive",
  },
  {
    label: "Classes Offered",
    value: "0",
    icon: BookOpen,
    href: "/admin/classes",
  },
  {
    label: "Print Inventory",
    value: "0",
    icon: Image,
    href: "/admin/prints",
  },
  {
    label: "Revenue",
    value: "$0",
    icon: DollarSign,
    href: "/admin/analytics",
  },
];

const quickActions = [
  {
    label: "Write Blog Post",
    icon: PenLine,
    href: "/admin/blog?action=new",
    color: "hover:border-[#C0C0C0]",
  },
  {
    label: "Generate Content",
    icon: Sparkles,
    href: "/admin/content-generator",
    color: "hover:border-[#C0C0C0]",
  },
  {
    label: "Send Campaign",
    icon: Send,
    href: "/admin/campaigns?action=new",
    color: "hover:border-[#C0C0C0]",
  },
  {
    label: "Upload Asset",
    icon: Upload,
    href: "/admin/archive?action=upload",
    color: "hover:border-[#C0C0C0]",
  },
];

const recentActivity = [
  {
    action: "No recent activity",
    time: "",
    icon: Clock,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function AdminDashboard() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-serif text-white mb-2">
          Welcome back, Artist
        </h1>
        <p className="text-white/50 text-sm">
          Here is an overview of your platform.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {statsCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} variants={cardVariants}>
              <Link href={card.href}>
                <div
                  className="bg-black border border-[#C0C0C0]/30 rounded-lg p-6 transition-all duration-300 hover:border-[#C0C0C0] hover:bg-[#C0C0C0]/5 cursor-pointer"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon
                      size={22}
                      className={`transition-colors duration-300 ${
                        hoveredCard === index
                          ? "text-[#C0C0C0]"
                          : "text-white/40"
                      }`}
                    />
                    <TrendingUp
                      size={14}
                      className="text-white/20"
                    />
                  </div>
                  <p className="text-3xl font-serif text-white mb-1">
                    {card.value}
                  </p>
                  <p className="text-sm text-white/50">{card.label}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-xl font-serif text-[#C0C0C0] mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.label} href={action.href}>
                <div
                  className={`flex items-center gap-3 bg-black border border-[#C0C0C0]/20 rounded-lg px-5 py-4 transition-all duration-300 ${action.color} hover:bg-[#C0C0C0]/5 cursor-pointer`}
                >
                  <Icon size={18} className="text-[#C0C0C0]" />
                  <span className="text-sm text-white">{action.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h2 className="text-xl font-serif text-[#C0C0C0] mb-4">
          Recent Activity
        </h2>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg divide-y divide-[#C0C0C0]/10">
          {recentActivity.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-4 px-6 py-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#C0C0C0]/10 flex items-center justify-center">
                  <Icon size={14} className="text-[#C0C0C0]/60" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/70">{item.action}</p>
                </div>
                {item.time && (
                  <span className="text-xs text-white/30">{item.time}</span>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
