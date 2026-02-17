"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  // Don't show on admin pages
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/auth")) {
    return null;
  }

  return (
    <footer className="border-t border-gray-800 bg-black/50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="text-sm tracking-widest mb-4 text-brand-silver">
              LACEY GREGG-MEHOJAH
            </p>
            <p className="text-gray-400 text-sm font-light">
              Female artist-therapist exploring trauma, justice, and
              transformation through paint, photography, and technology.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-sm tracking-widest mb-4 text-brand-silver">
              EXPLORE
            </p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/practice" className="hover:text-white transition">
                  My Practice
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/classes" className="hover:text-white transition">
                  Classes
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-sm tracking-widest mb-4 text-brand-silver">
              CONNECT
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://instagram.com/laceygreggmehojah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  Instagram <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/laceygreggmehojah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  LinkedIn <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://linktr.ee/laceygreggmehojah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  Linktree <ExternalLink size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Lacey Gregg-Mehojah. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
