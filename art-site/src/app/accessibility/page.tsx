import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility Statement | Lacey Gregg-Mehojah",
  description:
    "Accessibility statement for laceygreggmehojah.com — our commitment to WCAG 2.1 Level AA compliance and ADA Title III standards.",
};

export default function AccessibilityPage() {
  return (
    <section
      className="pt-28 pb-20 px-6 min-h-screen bg-black"
      aria-labelledby="accessibility-heading"
    >
      <div className="max-w-3xl mx-auto">
        {/* Page heading */}
        <div className="mb-16 text-center">
          <h1
            id="accessibility-heading"
            className="text-5xl md:text-6xl font-serif font-light tracking-wide text-white mb-4"
          >
            Accessibility
          </h1>
          <div className="h-px w-24 bg-brand-silver mx-auto" aria-hidden="true" />
        </div>

        <div className="space-y-8 text-brand-silver/80 font-sans font-light leading-relaxed">

          {/* Commitment */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Our Commitment
            </h2>
            <p>
              Lacey Gregg-Mehojah is committed to ensuring that this website is
              accessible to all visitors, including people with disabilities. We
              strive to meet or exceed the requirements of the{" "}
              <strong className="text-white font-medium">
                Web Content Accessibility Guidelines (WCAG) 2.1 Level AA
              </strong>{" "}
              and comply with{" "}
              <strong className="text-white font-medium">
                ADA Title III
              </strong>{" "}
              and{" "}
              <strong className="text-white font-medium">
                Section 508 of the Rehabilitation Act
              </strong>
              .
            </p>
          </div>

          {/* Measures taken */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Measures Taken
            </h2>
            <p className="mb-4">
              To support accessibility on this site, we have implemented the following:
            </p>
            <ul className="list-disc list-inside space-y-2 text-brand-silver/80">
              <li>
                <strong className="text-white font-medium">Skip navigation link</strong> —
                a &ldquo;Skip to main content&rdquo; link appears at the top of every page
                for keyboard users.
              </li>
              <li>
                <strong className="text-white font-medium">Semantic HTML5</strong> —
                we use <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;header&gt;</code>,{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;nav&gt;</code>,{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;main&gt;</code>,{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;article&gt;</code>, and{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;footer&gt;</code>{" "}
                elements to provide structure for assistive technologies.
              </li>
              <li>
                <strong className="text-white font-medium">ARIA attributes</strong> —
                ARIA roles, labels, <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">aria-expanded</code>,{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">aria-controls</code>,{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">aria-live</code>, and{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">aria-current</code>{" "}
                are applied throughout for dynamic content and navigation.
              </li>
              <li>
                <strong className="text-white font-medium">Keyboard navigation</strong> —
                all interactive elements are operable by keyboard. Focus is managed
                when menus open or close and when content expands.
              </li>
              <li>
                <strong className="text-white font-medium">Visible focus indicators</strong> —
                keyboard focus rings are clearly visible on all interactive elements,
                meeting WCAG 2.4.7 and the enhanced 2.4.11 criteria.
              </li>
              <li>
                <strong className="text-white font-medium">Color contrast</strong> —
                all text meets the minimum contrast ratio of 4.5:1 against its
                background (WCAG 1.4.3). Primary content uses white (#FFFFFF) on
                black (#000000), a ratio of 21:1.
              </li>
              <li>
                <strong className="text-white font-medium">Form labels</strong> —
                every form input has a programmatically associated{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">&lt;label&gt;</code>{" "}
                element. Error messages use <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">role=&quot;alert&quot;</code>{" "}
                to announce errors immediately to screen readers.
              </li>
              <li>
                <strong className="text-white font-medium">Reduced motion</strong> —
                animations are disabled or minimised when the visitor has enabled
                the &ldquo;Reduce Motion&rdquo; system preference (
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">prefers-reduced-motion: reduce</code>).
              </li>
              <li>
                <strong className="text-white font-medium">High-contrast mode</strong> —
                the site respects Windows High Contrast Mode via{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">forced-colors</code>{" "}
                CSS media query.
              </li>
              <li>
                <strong className="text-white font-medium">Decorative images</strong> —
                purely decorative elements carry{" "}
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">aria-hidden=&quot;true&quot;</code>{" "}
                so screen readers skip them.
              </li>
              <li>
                <strong className="text-white font-medium">Language attribute</strong> —
                the page language is set to English (
                <code className="text-brand-silver bg-brand-gray-800 px-1 rounded text-sm">lang=&quot;en&quot;</code>)
                to assist screen reader pronunciation.
              </li>
            </ul>
          </div>

          {/* Known limitations */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Known Limitations
            </h2>
            <p className="mb-4">
              While we aim for full WCAG 2.1 Level AA conformance, some
              third-party content or embedded media may not yet meet all
              criteria. We are actively working to address these gaps:
            </p>
            <ul className="list-disc list-inside space-y-2 text-brand-silver/80">
              <li>
                Artworks displayed as images may lack detailed descriptive alt
                text in some cases. We are progressively adding richer
                descriptions.
              </li>
              <li>
                Some motion animations powered by Framer Motion may not fully
                respect reduced-motion preferences in older browsers.
              </li>
            </ul>
          </div>

          {/* Technical specifications */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Technical Specifications
            </h2>
            <p className="mb-4">
              This site has been built and tested for compatibility with the
              following assistive technologies and browsers:
            </p>
            <ul className="list-disc list-inside space-y-2 text-brand-silver/80">
              <li>NVDA with Firefox on Windows</li>
              <li>JAWS with Chrome on Windows</li>
              <li>VoiceOver with Safari on macOS and iOS</li>
              <li>TalkBack with Chrome on Android</li>
            </ul>
            <p className="mt-4">
              The site relies on the following technologies for conformance:
              HTML5, CSS (including CSS custom properties), WAI-ARIA 1.2, and
              JavaScript. Content is accessible without JavaScript for core
              informational pages.
            </p>
          </div>

          {/* Testing */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Testing Approach
            </h2>
            <ul className="list-disc list-inside space-y-2 text-brand-silver/80">
              <li>Automated testing with axe-core and Lighthouse</li>
              <li>Manual keyboard-only navigation testing</li>
              <li>Color contrast verification using the WCAG Contrast Checker</li>
              <li>Screen reader testing with NVDA and VoiceOver</li>
              <li>Responsive design testing across mobile and desktop viewports</li>
            </ul>
          </div>

          {/* Feedback */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Feedback and Contact
            </h2>
            <p className="mb-4">
              We welcome feedback on the accessibility of this website. If you
              experience any barriers or have suggestions for improvement,
              please reach out:
            </p>
            <ul className="list-disc list-inside space-y-2 text-brand-silver/80">
              <li>
                <strong className="text-white font-medium">Email:</strong>{" "}
                accessibility@laceygreggmehojah.com
              </li>
              <li>
                <strong className="text-white font-medium">Response time:</strong>{" "}
                We aim to respond within 2 business days.
              </li>
            </ul>
            <p className="mt-4">
              We are committed to resolving any reported accessibility issues
              promptly and will provide an accessible alternative or
              equivalent information where a barrier cannot immediately be
              removed.
            </p>
          </div>

          {/* Formal complaints */}
          <div className="border border-brand-gray-800 rounded-lg p-8 bg-brand-gray-900/30">
            <h2 className="font-serif text-2xl text-white font-light mb-4">
              Formal Complaints
            </h2>
            <p>
              If you are not satisfied with our response, you may contact the
              U.S. Department of Justice Civil Rights Division regarding ADA
              compliance, or submit a complaint to the relevant national
              enforcement body in your jurisdiction.
            </p>
          </div>

          {/* Last updated */}
          <p className="text-xs text-gray-500 text-center pt-4">
            This accessibility statement was last reviewed on{" "}
            <time dateTime="2026-02-19">February 19, 2026</time>.
          </p>

          {/* Back link */}
          <div className="text-center pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-brand-silver hover:text-white transition-colors font-sans text-sm tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded"
            >
              &larr; Return to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
