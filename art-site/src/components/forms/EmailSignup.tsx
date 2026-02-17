"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || undefined }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong");
        return;
      }

      setStatus("success");
      setEmail("");
      setName("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-6"
          >
            <CheckCircle size={48} className="mx-auto mb-4 text-brand-silver" />
            <h3 className="text-xl font-serif font-light text-white mb-2">
              Welcome to the Community
            </h3>
            <p className="text-gray-400 text-sm">
              Check your inbox for a confirmation email.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-4 text-sm text-brand-silver hover:text-white transition"
            >
              Subscribe another email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="space-y-3"
          >
            <h3 className="text-lg font-serif font-light text-brand-silver text-center mb-1">
              Stay Connected - Healing &amp; Art Insights
            </h3>
            <p className="text-gray-500 text-xs text-center mb-4">
              Receive updates on new work, classes, and reflections on art &amp; healing.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name (optional)"
                className="flex-1 bg-brand-gray-900 border border-brand-gray-700 rounded px-4 py-2.5 text-white placeholder-gray-500 focus:border-brand-silver transition text-sm"
              />
              <div className="relative flex-1">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Your email"
                  className="w-full bg-brand-gray-900 border border-brand-gray-700 rounded pl-9 pr-4 py-2.5 text-white placeholder-gray-500 focus:border-brand-silver transition text-sm"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={status === "loading"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2.5 bg-brand-silver text-black font-medium rounded text-sm tracking-widest hover:bg-white transition disabled:opacity-50"
            >
              {status === "loading" ? "SUBSCRIBING..." : "SUBSCRIBE"}
            </motion.button>

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-red-400 text-xs"
              >
                <AlertCircle size={14} />
                {errorMessage}
              </motion.div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
