"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, Users, Video, Radio, Layers } from "lucide-react";
import type { ArtClass } from "@/lib/types";

const formatIcons: Record<string, React.ReactNode> = {
  recorded: <Video className="w-4 h-4" />,
  live: <Radio className="w-4 h-4" />,
  hybrid: <Layers className="w-4 h-4" />,
};

export default function ClassesPage() {
  const [classes, setClasses] = useState<ArtClass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchClasses() {
      try {
        const res = await fetch("/api/classes");
        if (res.ok) {
          const data = await res.json();
          setClasses(data.classes || []);
        }
      } catch {
        setClasses([]);
      } finally {
        setLoading(false);
      }
    }
    fetchClasses();
  }, []);

  return (
    <section className="pt-28 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-light tracking-wide text-white mb-4">
            Classes &amp; Workshops
          </h1>
          <div className="h-px w-24 bg-brand-silver mx-auto mb-6" />
          <p className="text-brand-silver/70 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Learn from an artist-therapist perspective. These classes blend
            technical skill-building with reflective practice, inviting you to
            deepen both your craft and your self-understanding.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-brand-gray-900 border border-brand-gray-800 rounded-lg p-8 animate-pulse"
              >
                <div className="h-6 bg-brand-gray-800 rounded w-3/4 mb-4" />
                <div className="h-4 bg-brand-gray-800 rounded w-full mb-2" />
                <div className="h-4 bg-brand-gray-800 rounded w-2/3 mb-6" />
                <div className="h-10 bg-brand-gray-800 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : classes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {classes.map((cls, i) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="bg-brand-gray-900 border border-brand-gray-800 rounded-lg p-8 hover:border-brand-silver/40 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-brand-silver/10 text-brand-silver border border-brand-silver/20 capitalize">
                    {formatIcons[cls.format]}
                    {cls.format}
                  </span>
                  {cls.duration_minutes && (
                    <span className="inline-flex items-center gap-1 text-xs text-brand-silver/60">
                      <Clock className="w-3 h-3" />
                      {cls.duration_minutes} min
                    </span>
                  )}
                  {cls.max_students && (
                    <span className="inline-flex items-center gap-1 text-xs text-brand-silver/60">
                      <Users className="w-3 h-3" />
                      {cls.max_students} max
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-xl text-white font-light mb-3">
                  {cls.title}
                </h2>
                <p className="text-brand-silver/70 font-sans text-sm leading-relaxed mb-6">
                  {cls.description}
                </p>

                {cls.materials && (
                  <p className="text-xs text-brand-silver/50 mb-4">
                    <span className="font-medium">Materials:</span>{" "}
                    {cls.materials}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-light text-white">
                      ${(cls.price / 100).toFixed(2)}
                    </span>
                    {cls.monthly_subscription_price && (
                      <span className="text-xs text-brand-silver/50 ml-2">
                        or ${(cls.monthly_subscription_price / 100).toFixed(2)}
                        /mo
                      </span>
                    )}
                  </div>
                  <button className="px-5 py-2 bg-brand-silver text-black text-sm font-medium rounded-lg hover:bg-white transition-colors">
                    Enroll
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <BookOpen className="w-12 h-12 text-brand-gray-700 mx-auto mb-4" />
            <h2 className="text-2xl font-serif font-light text-white mb-3">
              Classes Coming Soon
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              New classes and workshops are being developed. Check back soon for
              opportunities to learn, create, and grow together.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
