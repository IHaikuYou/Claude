"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="pt-28 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-light tracking-wide text-white mb-4">
            About
          </h1>
          <div className="h-px w-24 bg-brand-silver mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="space-y-8"
        >
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Artist &amp; Therapist
            </h2>
            <div className="space-y-4 text-brand-silver/80 font-sans font-light leading-relaxed">
              <p>
                Lacey Gregg-Mehojah is a visual artist and art therapist whose
                practice bridges the space between creative expression and
                therapeutic witness. Working across painting, photography, and
                digital media, her work explores themes of trauma, justice,
                resilience, and transformation.
              </p>
              <p>
                Her practice is organized into five interconnected branches:
                the Flower Series, Colors of My Soul, Landscape Paintings,
                Digital Photography, and Artistic Investigations in Technology.
                Each branch represents a distinct yet related mode of
                inquiry, united by a commitment to making the invisible visible
                and honoring the stories that live beneath the surface.
              </p>
              <p>
                As an art therapist, Lacey brings a deep understanding of how
                creative processes facilitate healing. This therapeutic lens
                informs every aspect of her artistic practice, from the
                materials she chooses to the subjects she explores. Her work
                invites viewers into a space of contemplation and connection,
                asking what it means to truly witness another person&apos;s
                experience.
              </p>
            </div>
          </div>

          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Philosophy
            </h2>
            <div className="space-y-4 text-brand-silver/80 font-sans font-light leading-relaxed">
              <p>
                At the core of this practice is a belief that art-making is
                an act of witness. Every painting, photograph, and digital
                experiment is an attempt to see clearly, to honor what is
                present, and to create space for transformation. This work
                does not shy away from difficulty. Instead, it sits with
                complexity and contradiction, trusting that beauty and truth
                can coexist with pain and injustice.
              </p>
              <p>
                The intersection of art and technology is an ongoing area of
                exploration. Rather than viewing technology as a replacement
                for the human hand, this practice investigates how emerging
                tools can deepen creative inquiry and expand the possibilities
                for expression and connection.
              </p>
            </div>
          </div>

          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Connect
            </h2>
            <p className="text-brand-silver/80 font-sans font-light leading-relaxed mb-6">
              For inquiries about commissions, exhibitions, collaborations, or
              therapeutic art workshops, please get in touch.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-silver text-black text-sm font-medium rounded-lg hover:bg-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                Subscribe to Newsletter
              </Link>
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-brand-silver/30 text-brand-silver text-sm font-medium rounded-lg hover:border-brand-silver hover:text-white transition-colors"
              >
                View My Practice
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
