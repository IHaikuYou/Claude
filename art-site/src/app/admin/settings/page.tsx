"use client";

import { useState } from "react";
import { Settings, Save, Globe, Mail, CreditCard, Palette } from "lucide-react";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("Lacey Gregg-Mehojah");
  const [siteDescription, setSiteDescription] = useState(
    "Female Artist-Therapist exploring trauma, justice, technology, and transformation"
  );
  const [contactEmail, setContactEmail] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">Settings</h1>
        <p className="text-white/50 text-sm">
          Configure your platform settings.
        </p>
      </div>

      <div className="space-y-6">
        <div className="border border-[#C0C0C0]/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-5">
            <Globe size={18} className="text-[#C0C0C0]" />
            <h2 className="text-lg font-serif text-white">General</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/60 mb-1.5">
                Site Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C0C0C0]/60"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-1.5">
                Site Description
              </label>
              <textarea
                value={siteDescription}
                onChange={(e) => setSiteDescription(e.target.value)}
                rows={2}
                className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C0C0C0]/60 resize-y"
              />
            </div>
          </div>
        </div>

        <div className="border border-[#C0C0C0]/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-5">
            <Mail size={18} className="text-[#C0C0C0]" />
            <h2 className="text-lg font-serif text-white">Email</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/60 mb-1.5">
                Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-black border border-[#C0C0C0]/20 rounded-md px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C0C0C0]/60"
              />
            </div>
            <p className="text-xs text-white/30">
              Configure Resend API key in your environment variables for email
              sending capabilities.
            </p>
          </div>
        </div>

        <div className="border border-[#C0C0C0]/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-5">
            <CreditCard size={18} className="text-[#C0C0C0]" />
            <h2 className="text-lg font-serif text-white">Payments</h2>
          </div>
          <p className="text-sm text-white/50">
            Stripe integration is configured via environment variables. Set
            STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to enable
            payments.
          </p>
        </div>

        <div className="border border-[#C0C0C0]/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-5">
            <Palette size={18} className="text-[#C0C0C0]" />
            <h2 className="text-lg font-serif text-white">Appearance</h2>
          </div>
          <p className="text-sm text-white/50">
            Theme configuration is managed through the Tailwind configuration
            file. Edit tailwind.config.ts to customize colors, fonts, and
            spacing.
          </p>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="flex items-center gap-2 px-6 py-2.5 bg-[#C0C0C0] text-black rounded-md font-medium text-sm hover:bg-white transition-colors"
      >
        <Save size={14} />
        {saved ? "Saved!" : "Save Settings"}
      </button>
    </div>
  );
}
