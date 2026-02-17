"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  BookOpen,
  RefreshCw,
  Video,
  Radio,
  Layers,
  Users,
  Clock,
} from "lucide-react";

interface ArtClass {
  id: string;
  title: string;
  description: string;
  format: "recorded" | "live" | "hybrid";
  duration_minutes: number | null;
  price: number;
  max_students: number | null;
  created_at: string;
}

const formatIcons: Record<string, React.ReactNode> = {
  recorded: <Video size={14} />,
  live: <Radio size={14} />,
  hybrid: <Layers size={14} />,
};

export default function AdminClassesPage() {
  const [classes, setClasses] = useState<ArtClass[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClasses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/classes");
      if (res.ok) {
        const data = await res.json();
        setClasses(data.classes || []);
      }
    } catch (error) {
      console.error("Failed to fetch classes:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-white mb-2">Classes</h1>
          <p className="text-white/50 text-sm">
            Manage classes and workshops.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#C0C0C0] text-black rounded-md text-sm font-medium hover:bg-white transition-colors">
          <Plus size={14} />
          New Class
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-white/40">
          <RefreshCw size={16} className="animate-spin mr-2" />
          <span className="text-sm">Loading classes...</span>
        </div>
      ) : classes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[#C0C0C0]/20 rounded-lg">
          <BookOpen size={40} className="text-white/20 mb-4" />
          <h2 className="text-lg font-serif text-white/60 mb-2">
            No classes yet
          </h2>
          <p className="text-sm text-white/40 text-center max-w-sm">
            Create classes and workshops for your students.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="border border-[#C0C0C0]/20 rounded-lg p-6 hover:border-[#C0C0C0]/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-[#C0C0C0]/10 text-[#C0C0C0] border border-[#C0C0C0]/20 capitalize">
                  {formatIcons[cls.format]}
                  {cls.format}
                </span>
                {cls.duration_minutes && (
                  <span className="inline-flex items-center gap-1 text-xs text-white/40">
                    <Clock size={12} />
                    {cls.duration_minutes} min
                  </span>
                )}
                {cls.max_students && (
                  <span className="inline-flex items-center gap-1 text-xs text-white/40">
                    <Users size={12} />
                    {cls.max_students} max
                  </span>
                )}
              </div>
              <h3 className="text-lg font-serif text-white mb-2">
                {cls.title}
              </h3>
              <p className="text-sm text-white/50 line-clamp-2 mb-4">
                {cls.description}
              </p>
              <p className="text-lg font-light text-white">
                ${(cls.price / 100).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
