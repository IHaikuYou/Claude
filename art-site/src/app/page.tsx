"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Flower2,
  Palette,
  Mountain,
  Camera,
  Cpu,
  Mail,
  ArrowRight,
  X,
} from "lucide-react";

interface Branch {
  id: string;
  title: string;
  icon: React.ReactNode;
  tagline: string;
  description: string;
}

const branches: Branch[] = [
  {
    id: "flower-series",
    title: "Flower Series",
    icon: <Flower2 className="w-8 h-8" aria-hidden="true" />,
    tagline: "Beauty as resistance",
    description:
      "An ongoing body of work exploring the resilience found in natural forms. Each painting in the Flower Series serves as a meditation on growth through adversity, rendering botanical subjects with raw emotional intensity. These works invite viewers to consider how beauty persists even in damaged ecosystems, drawing parallels between the tenacity of wildflowers and the human capacity for healing after trauma.",
  },
  {
    id: "colors-of-my-soul",
    title: "Colors of My Soul",
    icon: <Palette className="w-8 h-8" aria-hidden="true" />,
    tagline: "Internal landscapes made visible",
    description:
      "A deeply personal series translating emotional and psychological states into abstract color fields. Colors of My Soul draws from the art therapy tradition of externalizing inner experience, using saturated hues and gestural mark-making to give form to grief, joy, rage, and tenderness. Each piece functions as both artistic expression and therapeutic document, charting the terrain of lived emotional experience.",
  },
  {
    id: "landscape-paintings",
    title: "Landscape Paintings",
    icon: <Mountain className="w-8 h-8" aria-hidden="true" />,
    tagline: "Place as witness",
    description:
      "Landscape paintings that move beyond scenic representation to explore how places hold memory and meaning. These works document specific locations that have witnessed significant personal and collective events, treating the land itself as a keeper of stories. Through atmospheric color and layered texture, the paintings ask what it means to truly see a place and to be seen by it in return.",
  },
  {
    id: "digital-photography",
    title: "Digital Photography",
    icon: <Camera className="w-8 h-8" aria-hidden="true" />,
    tagline: "Capturing the liminal",
    description:
      "A photographic practice focused on moments of transition and the spaces between defined states. This body of work uses digital photography to document the overlooked and in-between: the light before dawn, the decay that precedes renewal, the threshold between public and private space. Each image is both document and interpretation, using composition and timing to reveal what ordinarily passes unseen.",
  },
  {
    id: "artistic-investigations",
    title: "Artistic Investigations in Technology",
    icon: <Cpu className="w-8 h-8" aria-hidden="true" />,
    tagline: "Where code meets canvas",
    description:
      "An experimental branch of practice exploring the intersection of art-making, therapeutic process, and emerging technologies. This work investigates how tools like AI, generative algorithms, and digital fabrication can extend and transform the creative process. Rather than replacing the human hand, these investigations ask how technology might deepen artistic inquiry and expand the possibilities for witness and expression.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const expandVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: "auto", opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function HomePage() {
  const [expandedBranch, setExpandedBranch] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleBranch = (id: string) => {
    setExpandedBranch(expandedBranch === id ? null : id);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || undefined }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setSubmitStatus("success");
      setEmail("");
      setName("");
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const scrollToBranches = () => {
    const el = document.getElementById("branches");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      el.focus();
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* ===== Hero Section ===== */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
        aria-labelledby="hero-heading"
      >
        {/* Decorative silver line — hidden from assistive tech */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-brand-silver to-transparent"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <h1
            id="hero-heading"
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-white mb-6"
          >
            Witnessing Through Paint
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <p className="text-lg md:text-xl text-brand-silver font-sans font-light tracking-wide max-w-2xl mx-auto mb-4">
              Female Artist-Therapist exploring trauma, justice, technology, and transformation
            </p>
          </motion.div>
        </motion.div>

        {/* ===== Email Signup Form ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="w-full max-w-xl mx-auto mt-12"
        >
          <div className="border border-brand-silver/30 rounded-lg p-6 md:p-8 bg-brand-gray-900/50 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Mail className="w-5 h-5 text-brand-silver" aria-hidden="true" />
              <h2 className="font-serif text-xl md:text-2xl text-white font-light">
                Stay Connected
              </h2>
            </div>
            <p className="text-brand-silver/80 font-sans text-sm mb-6 font-light" id="signup-desc">
              Healing &amp; Art Insights
            </p>

            {/* aria-live region announces status changes to screen readers */}
            <div aria-live="polite" aria-atomic="true">
              {submitStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <p className="text-brand-silver font-sans text-base">
                    Thank you for subscribing. Welcome to the journey.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="space-y-3"
                  aria-describedby="signup-desc"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="sr-only"
                    >
                      Name (optional)
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      placeholder="Name (optional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      className="w-full bg-black/60 border border-brand-gray-700 rounded px-4 py-3 text-white font-sans text-sm placeholder:text-brand-gray-500 focus:border-brand-silver transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="signup-email"
                      className="sr-only"
                    >
                      Email address (required)
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby={submitStatus === "error" ? "signup-error" : undefined}
                      className="w-full bg-black/60 border border-brand-gray-700 rounded px-4 py-3 text-white font-sans text-sm placeholder:text-brand-gray-500 focus:border-brand-silver transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    aria-disabled={submitStatus === "loading"}
                    className="w-full bg-brand-silver text-black font-sans font-medium text-sm tracking-wide py-3 rounded hover:bg-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {submitStatus === "loading" ? (
                      <>
                        <span aria-live="polite">Subscribing&hellip;</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  {submitStatus === "error" && (
                    <motion.p
                      id="signup-error"
                      role="alert"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-400 text-xs font-sans text-center mt-2"
                    >
                      {errorMessage}
                    </motion.p>
                  )}

                  <p className="text-brand-gray-600 text-xs font-sans text-center mt-2">
                    No spam. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>

        {/* ===== Explore CTA Button ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-10"
        >
          <button
            onClick={scrollToBranches}
            className="group flex flex-col items-center gap-2 text-brand-silver hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded p-2"
            aria-label="Scroll down to explore my practice"
          >
            <span className="font-sans text-sm tracking-widest uppercase">
              Explore My Practice
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </button>
        </motion.div>
      </section>

      {/* ===== Practice Branches Section ===== */}
      <section
        id="branches"
        className="py-24 px-6"
        aria-labelledby="branches-heading"
        tabIndex={-1}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            id="branches-heading"
            className="font-serif text-3xl md:text-4xl font-light text-white mb-4"
          >
            Five Branches of Practice
          </h2>
          <div className="w-16 h-px bg-brand-silver mx-auto mb-4" aria-hidden="true" />
          <p className="text-brand-silver/70 font-sans font-light max-w-xl mx-auto">
            Each branch represents a distinct yet interconnected dimension of my
            work as an artist-therapist.
          </p>
        </motion.div>

        <div
          className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 md:gap-6"
          role="list"
          aria-label="Practice branches"
        >
          {branches.map((branch, i) => (
            <motion.div
              key={branch.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="flex flex-col items-center"
              role="listitem"
            >
              <button
                onClick={() => toggleBranch(branch.id)}
                className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-lg p-2"
                aria-expanded={expandedBranch === branch.id}
                aria-controls={`branch-detail-${branch.id}`}
                aria-label={`${branch.title}: ${branch.tagline}. ${expandedBranch === branch.id ? "Collapse" : "Expand"} details`}
              >
                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-brand-gray-700 flex items-center justify-center bg-brand-gray-900/40 transition-all duration-500 group-hover:border-brand-silver group-hover:shadow-[0_0_30px_rgba(192,192,192,0.2)] branch-glow cursor-pointer">
                  <div className="text-brand-silver transition-colors duration-300 group-hover:text-white">
                    {branch.icon}
                  </div>
                </div>
                <h3 className="font-serif text-sm md:text-base text-white mt-4 text-center leading-tight">
                  {branch.title}
                </h3>
                <p className="text-brand-silver/60 text-xs font-sans mt-1 text-center">
                  {branch.tagline}
                </p>
              </button>
            </motion.div>
          ))}
        </div>

        {/* ===== Expanded Branch Detail ===== */}
        {branches.map((branch) => (
          <div
            key={branch.id}
            id={`branch-detail-${branch.id}`}
            role="region"
            aria-label={`${branch.title} details`}
            hidden={expandedBranch !== branch.id}
          >
            <AnimatePresence mode="wait">
              {expandedBranch === branch.id && (
                <motion.div
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  variants={expandVariants}
                  className="overflow-hidden"
                >
                  <div className="max-w-3xl mx-auto mt-12 border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30 relative">
                    <button
                      onClick={() => setExpandedBranch(null)}
                      className="absolute top-4 right-4 text-brand-gray-500 hover:text-brand-silver transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded p-1"
                      aria-label={`Close ${branch.title} details`}
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-brand-silver" aria-hidden="true">{branch.icon}</div>
                        <h3 className="font-serif text-2xl text-white font-light">
                          {branch.title}
                        </h3>
                      </div>
                      <p className="text-brand-silver/80 font-sans font-light leading-relaxed">
                        {branch.description}
                      </p>
                      <div className="mt-6">
                        <a
                          href="/practice"
                          className="inline-flex items-center gap-2 text-brand-silver hover:text-white font-sans text-sm tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded"
                        >
                          <span>View Full Practice</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </section>

      {/* ===== Bottom Decorative Line ===== */}
      <div className="flex justify-center pb-16" aria-hidden="true">
        <div className="w-px h-16 bg-gradient-to-b from-brand-silver/40 to-transparent" />
      </div>
    </div>
  );
}
