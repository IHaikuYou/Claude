"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  FileText,
  Sparkles,
  Archive,
  Image,
  Send,
  BookOpen,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ArrowLeft,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Emails", href: "/admin/emails", icon: Mail },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Content Generator", href: "/admin/content-generator", icon: Sparkles },
  { label: "Archive", href: "/admin/archive", icon: Archive },
  { label: "Prints", href: "/admin/prints", icon: Image },
  { label: "Campaigns", href: "/admin/campaigns", icon: Send },
  { label: "Classes", href: "/admin/classes", icon: BookOpen },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
    } catch {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <aside className="fixed top-0 left-0 w-64 h-screen bg-black border-r border-[#C0C0C0]/20 flex flex-col z-50">
        <div className="p-6 border-b border-[#C0C0C0]/20">
          <h2 className="text-xl font-serif text-[#C0C0C0] tracking-wide">
            Admin Panel
          </h2>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${
                      active
                        ? "bg-[#C0C0C0]/15 text-[#C0C0C0] border-l-2 border-[#C0C0C0]"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={active ? "text-[#C0C0C0]" : "text-white/50"}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-[#C0C0C0]/20 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white transition-colors rounded-md hover:bg-white/5"
          >
            <ArrowLeft size={16} />
            <span>Back to Site</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-red-400 transition-colors rounded-md hover:bg-white/5 w-full text-left"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="ml-64 min-h-screen">
        <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-sm border-b border-[#C0C0C0]/20 px-8 py-4 flex items-center justify-between">
          <h1 className="text-lg font-serif text-white">
            Admin
          </h1>
          <Link
            href="/"
            className="text-sm text-[#C0C0C0] hover:text-white transition-colors"
          >
            Back to Site
          </Link>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
