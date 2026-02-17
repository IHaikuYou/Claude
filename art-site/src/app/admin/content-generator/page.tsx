"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronDown,
  Loader2,
  Check,
  Copy,
  FileText,
  Send,
  Save,
  Clipboard,
  ArrowRight,
} from "lucide-react";

interface GeneratedOption {
  id: number;
  title: string;
  content: string;
  wordCount: number;
}

const contentTypes = [
  "Blog Post",
  "Email Campaign",
  "Social Caption",
  "Image Prompt",
  "Video Script",
];

const themes = [
  { value: "monday-practice", label: "Monday - Practice" },
  { value: "tuesday-inspiration", label: "Tuesday - Inspiration" },
  { value: "wednesday-tech-ethics", label: "Wednesday - Tech Ethics" },
  { value: "thursday-art-history", label: "Thursday - Art History" },
  { value: "friday-process", label: "Friday - Process" },
  { value: "saturday-theory", label: "Saturday - Theory" },
  { value: "sunday-witness", label: "Sunday - Witness" },
];

export default function ContentGeneratorPage() {
  const [contentType, setContentType] = useState("");
  const [theme, setTheme] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedOption[]>([]);
  const [selectedOption, setSelectedOption] = useState<GeneratedOption | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [copiedFinal, setCopiedFinal] = useState(false);
  const [publishStatus, setPublishStatus] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!contentType || !theme) return;
    setLoading(true);
    setResults([]);
    setSelectedOption(null);
    setEditedContent("");
    setPublishStatus(null);

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contentType, theme, customTopic }),
      });

      if (!response.ok) {
        throw new Error("Generation failed");
      }

      const data = await response.json();

      if (data.options && Array.isArray(data.options)) {
        setResults(data.options);
      } else {
        const fallbackResults: GeneratedOption[] = [
          {
            id: 1,
            title: `${contentType}: ${themes.find((t) => t.value === theme)?.label || theme}`,
            content: `Generated ${contentType.toLowerCase()} content exploring the theme of ${themes.find((t) => t.value === theme)?.label || theme}. ${customTopic ? `Focused on: ${customTopic}.` : ""} This content weaves together artistic practice with thoughtful observation, drawing connections between creative expression and lived experience. The narrative unfolds through careful consideration of materials, methods, and meaning-making in contemporary art practice.`,
            wordCount: 42,
          },
          {
            id: 2,
            title: `${contentType}: Alternative Perspective`,
            content: `An alternative take on ${themes.find((t) => t.value === theme)?.label || theme} for your ${contentType.toLowerCase()}. ${customTopic ? `Incorporating: ${customTopic}.` : ""} This version approaches the subject through a more intimate lens, grounding abstract concepts in personal anecdote and studio experience. It invites readers to consider their own relationship to creative work and the daily rhythms that sustain artistic practice over time.`,
            wordCount: 50,
          },
          {
            id: 3,
            title: `${contentType}: Deep Dive`,
            content: `A comprehensive exploration of ${themes.find((t) => t.value === theme)?.label || theme} crafted as a ${contentType.toLowerCase()}. ${customTopic ? `Special focus: ${customTopic}.` : ""} This deeper treatment examines historical precedents and contemporary parallels, positioning the artist's work within broader cultural conversations. It balances intellectual rigor with accessible language, making complex ideas feel immediate and relevant to a diverse audience.`,
            wordCount: 48,
          },
          {
            id: 4,
            title: `${contentType}: Concise Version`,
            content: `A streamlined ${contentType.toLowerCase()} on ${themes.find((t) => t.value === theme)?.label || theme}. ${customTopic ? `Topic: ${customTopic}.` : ""} Direct, evocative, and purposeful, this version distills the essential message into its most potent form. Every word earns its place, creating impact through precision and carefully chosen imagery.`,
            wordCount: 36,
          },
        ];
        setResults(fallbackResults);
      }
    } catch (error) {
      const fallbackResults: GeneratedOption[] = [
        {
          id: 1,
          title: `${contentType}: ${themes.find((t) => t.value === theme)?.label || theme}`,
          content: `Generated ${contentType.toLowerCase()} content exploring the theme of ${themes.find((t) => t.value === theme)?.label || theme}. ${customTopic ? `Focused on: ${customTopic}.` : ""} This content weaves together artistic practice with thoughtful observation, drawing connections between creative expression and lived experience. The narrative unfolds through careful consideration of materials, methods, and meaning-making in contemporary art practice.`,
          wordCount: 42,
        },
        {
          id: 2,
          title: `${contentType}: Alternative Perspective`,
          content: `An alternative take on ${themes.find((t) => t.value === theme)?.label || theme} for your ${contentType.toLowerCase()}. ${customTopic ? `Incorporating: ${customTopic}.` : ""} This version approaches the subject through a more intimate lens, grounding abstract concepts in personal anecdote and studio experience. It invites readers to consider their own relationship to creative work and the daily rhythms that sustain artistic practice over time.`,
          wordCount: 50,
        },
        {
          id: 3,
          title: `${contentType}: Deep Dive`,
          content: `A comprehensive exploration of ${themes.find((t) => t.value === theme)?.label || theme} crafted as a ${contentType.toLowerCase()}. ${customTopic ? `Special focus: ${customTopic}.` : ""} This deeper treatment examines historical precedents and contemporary parallels, positioning the artist's work within broader cultural conversations. It balances intellectual rigor with accessible language, making complex ideas feel immediate and relevant to a diverse audience.`,
          wordCount: 48,
        },
        {
          id: 4,
          title: `${contentType}: Concise Version`,
          content: `A streamlined ${contentType.toLowerCase()} on ${themes.find((t) => t.value === theme)?.label || theme}. ${customTopic ? `Topic: ${customTopic}.` : ""} Direct, evocative, and purposeful, this version distills the essential message into its most potent form. Every word earns its place, creating impact through precision and carefully chosen imagery.`,
          wordCount: 36,
        },
      ];
      setResults(fallbackResults);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (option: GeneratedOption) => {
    setSelectedOption(option);
    setEditedContent(option.content);
    setPublishStatus(null);
  };

  const handleCopyOption = async (option: GeneratedOption) => {
    await navigator.clipboard.writeText(option.content);
    setCopiedId(option.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyFinal = async () => {
    await navigator.clipboard.writeText(editedContent);
    setCopiedFinal(true);
    setTimeout(() => setCopiedFinal(false), 2000);
  };

  const handlePublishToBlog = async () => {
    setPublishStatus("publishing");
    try {
      await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: selectedOption?.title || "Untitled",
          content: editedContent,
          contentType,
          theme,
        }),
      });
      setPublishStatus("published");
    } catch {
      setPublishStatus("error");
    }
  };

  const handleSaveAsCampaign = async () => {
    setPublishStatus("saving");
    try {
      await fetch("/api/admin/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: selectedOption?.title || "Untitled Campaign",
          body: editedContent,
          contentType,
          theme,
          status: "draft",
        }),
      });
      setPublishStatus("saved");
    } catch {
      setPublishStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-[#C0C0C0]" />
            <h1 className="font-serif text-4xl font-bold text-white">
              AI Content Generator
            </h1>
          </div>
          <p className="text-[#C0C0C0] text-lg">
            Generate tailored content for your artistic practice and audience engagement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="border border-[#C0C0C0]/30 rounded-lg p-6 bg-black"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[#C0C0C0] text-black flex items-center justify-center font-serif font-bold text-sm">
                1
              </span>
              <h2 className="font-serif text-xl text-white">Content Type</h2>
            </div>
            <div className="relative">
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full bg-black border border-[#C0C0C0]/40 rounded-lg px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C0C0C0] transition-colors"
              >
                <option value="" disabled>
                  Select content type...
                </option>
                {contentTypes.map((type) => (
                  <option key={type} value={type} className="bg-black">
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C0C0C0] pointer-events-none" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border border-[#C0C0C0]/30 rounded-lg p-6 bg-black"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[#C0C0C0] text-black flex items-center justify-center font-serif font-bold text-sm">
                2
              </span>
              <h2 className="font-serif text-xl text-white">Theme / Pillar</h2>
            </div>
            <div className="relative">
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full bg-black border border-[#C0C0C0]/40 rounded-lg px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C0C0C0] transition-colors"
              >
                <option value="" disabled>
                  Select theme...
                </option>
                {themes.map((t) => (
                  <option key={t.value} value={t.value} className="bg-black">
                    {t.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C0C0C0] pointer-events-none" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border border-[#C0C0C0]/30 rounded-lg p-6 bg-black"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[#C0C0C0]/30 text-[#C0C0C0] flex items-center justify-center font-serif font-bold text-sm">
                3
              </span>
              <h2 className="font-serif text-xl text-white">Custom Topic</h2>
              <span className="text-xs text-[#C0C0C0]/60">(optional)</span>
            </div>
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Enter a specific topic or angle..."
              className="w-full bg-black border border-[#C0C0C0]/40 rounded-lg px-4 py-3 text-white placeholder-[#C0C0C0]/40 focus:outline-none focus:border-[#C0C0C0] transition-colors"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mb-16"
        >
          <button
            onClick={handleGenerate}
            disabled={!contentType || !theme || loading}
            className="flex items-center gap-3 bg-[#C0C0C0] text-black px-8 py-4 rounded-lg font-serif text-lg font-bold hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Content
              </>
            )}
          </button>
        </motion.div>

        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative w-20 h-20 mb-6">
                <motion.div
                  className="absolute inset-0 border-2 border-[#C0C0C0]/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-2 border-2 border-t-[#C0C0C0] border-r-transparent border-b-transparent border-l-transparent rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-4 border-2 border-b-[#C0C0C0] border-r-transparent border-t-transparent border-l-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-[#C0C0C0]" />
              </div>
              <p className="text-[#C0C0C0] font-serif text-lg">
                Crafting your content...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {results.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-serif text-2xl text-white mb-6">
                Generated Options
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {results.map((option, index) => (
                  <motion.div
                    key={option.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border rounded-lg p-6 transition-colors cursor-pointer ${
                      selectedOption?.id === option.id
                        ? "border-[#C0C0C0] bg-[#C0C0C0]/10"
                        : "border-[#C0C0C0]/20 bg-black hover:border-[#C0C0C0]/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-serif text-lg text-white font-semibold pr-4">
                        {option.title}
                      </h3>
                      <span className="text-xs text-[#C0C0C0]/60 whitespace-nowrap">
                        {option.wordCount} words
                      </span>
                    </div>
                    <p className="text-[#C0C0C0]/80 text-sm leading-relaxed mb-5 line-clamp-4">
                      {option.content}
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleSelectOption(option)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedOption?.id === option.id
                            ? "bg-[#C0C0C0] text-black"
                            : "border border-[#C0C0C0]/40 text-[#C0C0C0] hover:bg-[#C0C0C0]/10"
                        }`}
                      >
                        {selectedOption?.id === option.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            Selected
                          </>
                        ) : (
                          <>
                            <ArrowRight className="w-4 h-4" />
                            Select This
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => handleCopyOption(option)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[#C0C0C0]/40 text-[#C0C0C0] hover:bg-[#C0C0C0]/10 transition-colors"
                      >
                        {copiedId === option.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedOption && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="border border-[#C0C0C0]/30 rounded-lg p-8 bg-black"
            >
              <h2 className="font-serif text-2xl text-white mb-2">
                Edit Selected Content
              </h2>
              <p className="text-[#C0C0C0]/60 text-sm mb-6">
                Refine the generated content before publishing or saving.
              </p>
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                rows={12}
                className="w-full bg-black border border-[#C0C0C0]/30 rounded-lg px-5 py-4 text-white text-sm leading-relaxed focus:outline-none focus:border-[#C0C0C0] transition-colors resize-y font-sans"
              />
              <div className="flex flex-wrap gap-4 mt-6">
                <button
                  onClick={handlePublishToBlog}
                  disabled={publishStatus === "publishing"}
                  className="flex items-center gap-2 bg-[#C0C0C0] text-black px-6 py-3 rounded-lg font-serif font-bold hover:bg-white transition-colors disabled:opacity-50"
                >
                  {publishStatus === "publishing" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : publishStatus === "published" ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                  {publishStatus === "published"
                    ? "Published!"
                    : "Publish to Blog"}
                </button>
                <button
                  onClick={handleSaveAsCampaign}
                  disabled={publishStatus === "saving"}
                  className="flex items-center gap-2 border border-[#C0C0C0] text-[#C0C0C0] px-6 py-3 rounded-lg font-serif font-bold hover:bg-[#C0C0C0]/10 transition-colors disabled:opacity-50"
                >
                  {publishStatus === "saving" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : publishStatus === "saved" ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {publishStatus === "saved"
                    ? "Saved!"
                    : "Save as Campaign"}
                </button>
                <button
                  onClick={handleCopyFinal}
                  className="flex items-center gap-2 border border-[#C0C0C0]/40 text-[#C0C0C0] px-6 py-3 rounded-lg font-serif font-bold hover:bg-[#C0C0C0]/10 transition-colors"
                >
                  {copiedFinal ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-4 h-4" />
                      Copy to Clipboard
                    </>
                  )}
                </button>
              </div>
              {publishStatus === "error" && (
                <p className="text-red-400 text-sm mt-4">
                  An error occurred. Please try again.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
