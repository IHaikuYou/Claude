"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flower2,
  Palette,
  Mountain,
  Camera,
  Cpu,
  ArrowRight,
  X,
} from "lucide-react";

const branches = [
  {
    id: "flower-series",
    title: "Flower Series",
    icon: <Flower2 className="w-10 h-10" />,
    tagline: "Beauty as resistance",
    description:
      "An ongoing body of work exploring the resilience found in natural forms. Each painting in the Flower Series serves as a meditation on growth through adversity, rendering botanical subjects with raw emotional intensity. These works invite viewers to consider how beauty persists even in damaged ecosystems, drawing parallels between the tenacity of wildflowers and the human capacity for healing after trauma.",
    works: [
      "Sunflower After Storm",
      "Roots in Concrete",
      "Bloom Cycle",
      "Petal & Thorn",
    ],
  },
  {
    id: "colors-of-my-soul",
    title: "Colors of My Soul",
    icon: <Palette className="w-10 h-10" />,
    tagline: "Internal landscapes made visible",
    description:
      "A deeply personal series translating emotional and psychological states into abstract color fields. Colors of My Soul draws from the art therapy tradition of externalizing inner experience, using saturated hues and gestural mark-making to give form to grief, joy, rage, and tenderness. Each piece functions as both artistic expression and therapeutic document, charting the terrain of lived emotional experience.",
    works: [
      "Grief in Cobalt",
      "Joy Spectrum",
      "Rage Field",
      "Tenderness Map",
    ],
  },
  {
    id: "landscape-paintings",
    title: "Landscape Paintings",
    icon: <Mountain className="w-10 h-10" />,
    tagline: "Place as witness",
    description:
      "Landscape paintings that move beyond scenic representation to explore how places hold memory and meaning. These works document specific locations that have witnessed significant personal and collective events, treating the land itself as a keeper of stories. Through atmospheric color and layered texture, the paintings ask what it means to truly see a place and to be seen by it in return.",
    works: [
      "Witness Ground",
      "Memory Horizon",
      "Layered Earth",
      "The Still Field",
    ],
  },
  {
    id: "digital-photography",
    title: "Digital Photography",
    icon: <Camera className="w-10 h-10" />,
    tagline: "Capturing the liminal",
    description:
      "A photographic practice focused on moments of transition and the spaces between defined states. This body of work uses digital photography to document the overlooked and in-between: the light before dawn, the decay that precedes renewal, the threshold between public and private space. Each image is both document and interpretation, using composition and timing to reveal what ordinarily passes unseen.",
    works: [
      "Threshold Series",
      "Pre-Dawn",
      "Decay & Renewal",
      "Liminal Spaces",
    ],
  },
  {
    id: "artistic-investigations",
    title: "Artistic Investigations in Technology",
    icon: <Cpu className="w-10 h-10" />,
    tagline: "Where code meets canvas",
    description:
      "An experimental branch of practice exploring the intersection of art-making, therapeutic process, and emerging technologies. This work investigates how tools like AI, generative algorithms, and digital fabrication can extend and transform the creative process. Rather than replacing the human hand, these investigations ask how technology might deepen artistic inquiry and expand the possibilities for witness and expression.",
    works: [
      "Algorithm & Gesture",
      "Neural Landscapes",
      "Digital Witness",
      "Code Canvas",
    ],
  },
];

export default function PracticePage() {
  const [activeBranch, setActiveBranch] = useState<string | null>(null);

  const active = branches.find((b) => b.id === activeBranch);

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
            My Practice
          </h1>
          <div className="h-px w-24 bg-brand-silver mx-auto mb-6" />
          <p className="text-brand-silver/70 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            My work unfolds across five interconnected branches, each
            representing a distinct dimension of creative inquiry. Together they
            form a practice rooted in witnessing, healing, and transformation.
          </p>
        </motion.div>

        <div className="space-y-6">
          {branches.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <button
                onClick={() =>
                  setActiveBranch(
                    activeBranch === branch.id ? null : branch.id
                  )
                }
                className="w-full text-left group"
              >
                <div className="flex items-center gap-6 p-6 border border-brand-gray-800 rounded-lg hover:border-brand-silver/40 transition-all duration-300 bg-brand-gray-900/30">
                  <div className="text-brand-silver group-hover:text-white transition-colors duration-300 shrink-0">
                    {branch.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-serif text-xl md:text-2xl text-white font-light group-hover:text-brand-silver transition-colors">
                      {branch.title}
                    </h2>
                    <p className="text-brand-silver/60 text-sm mt-1">
                      {branch.tagline}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 text-brand-silver/40 transition-transform duration-300 shrink-0 ${
                      activeBranch === branch.id ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {activeBranch === branch.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 border border-t-0 border-brand-gray-800 rounded-b-lg bg-brand-gray-900/20">
                      <p className="text-brand-silver/80 font-sans font-light leading-relaxed mb-6">
                        {branch.description}
                      </p>
                      <div>
                        <h3 className="text-sm uppercase tracking-widest text-brand-silver/50 mb-3">
                          Selected Works
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {branch.works.map((work) => (
                            <div
                              key={work}
                              className="px-4 py-3 border border-brand-gray-800 rounded-md text-sm text-white/70 bg-brand-gray-900/40"
                            >
                              {work}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
