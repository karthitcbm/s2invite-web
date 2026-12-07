import React, { useEffect, useState } from "react";

const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBt1Nm2T1OqeSVmhmwWT4RsHVK5P7DWs4HTvVXAdMmBJiM1Q8w1t8YQqyHKejB2bLGE1UScjxRCEJVZyM7ks2oW9XE40RoTM4xA6wGi5zkLMCPhjZ87f3sG-60eX1TqFlIOvLT7xZ0xCYvJEBvSq1Z0C9_b-4m4_gIWuceLbbXAcBCkP1DgkYzpYVB3tDBkU-kWQowp-lmUI2ct2jf4W3kwhEd6MS-dXxQA3N38qzc0lM9kmzKePTd9Ys9I";

const STORAGE_KEY = "s2_whatsapp_reminder_arun_divya";

const TAILWIND_THEME = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "brand-teal": "#134E4A",
        "brand-copper": "#B45309",
        "light-primary": "#003633",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#134E4A",
        "light-on-primary-container": "#87BEB8",
        "light-secondary": "#9B4500",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#FD8A42",
        "light-on-secondary-container": "#682C00",
        "light-background": "#F9FAF8",
        "light-on-background": "#191C1B",
        "light-surface": "#F9FAF8",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F3F4F2",
        "light-surface-container": "#EDEEEC",
        "light-on-surface": "#191C1B",
        "light-surface-variant": "#DBE4E2",
        "light-on-surface-variant": "#404847",
        "light-outline": "#707977",
        "light-outline-variant": "#BFC8C6",
        "light-inverse-surface": "#2E3130",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "40px",
        "page-margin": "16px",
      },
      fontFamily: {
        display: ['"Fraunces"', "sans-serif"],
        headline: ['"Fraunces"', "sans-serif"],
        title: ['"Manrope"', "sans-serif"],
        body: ['"Manrope"', "sans-serif"],
        label: ['"Manrope"', "sans-serif"],
      },
      fontSize: {
        "display-lg": ["44px", { lineHeight: "52px", letterSpacing: "-0.5px", fontWeight: "600" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "0px", fontWeight: "500" }],
        "title-lg": ["20px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", letterSpacing: "0.1px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "22px", letterSpacing: "0.1px", fontWeight: "400" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "600" }],
        "label-sm": ["11px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "500" }],
      },
      transitionDuration: {
        "state-change": "120ms",
      },
    },
  },
};

export default function App() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [stylesReady, setStylesReady] = useState(false);

  useEffect(() => {
    document.title = "S. Arun & R. Divya — 2027 Editorial Smart Invite";

    const links = [
      {
        id: "font-fraunces-manrope",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&display=swap",
      },
      {
        id: "font-material-symbols",
        href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block",
      },
    ];

    links.forEach(({ id, href }) => {
      if (!document.getElementById(id)) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
    });

    if (!document.getElementById("material-symbols-fix")) {
      const style = document.createElement("style");
      style.id = "material-symbols-fix";
      style.textContent = `
        .material-symbols-outlined {
          display: inline-block;
          width: 1em;
          height: 1em;
          line-height: 1 !important;
          box-sizing: content-box;
          overflow: hidden;
          white-space: nowrap;
          direction: ltr;
          vertical-align: middle;
        }
      `;
      document.head.appendChild(style);
    }

    const applyConfig = () => {
      if (window.tailwind) {
        window.tailwind.config = TAILWIND_THEME;
        setStylesReady(true);
      }
    };

    const existingScript = document.getElementById("tailwind-cdn-script");
    if (existingScript) {
      applyConfig();
    } else {
      const cdnScript = document.createElement("script");
      cdnScript.id = "tailwind-cdn-script";
      cdnScript.src = "https://cdn.tailwindcss.com?plugins=forms,container-queries";
      cdnScript.onload = applyConfig;
      document.head.appendChild(cdnScript);
    }

    try {
      const savedPhone = localStorage.getItem(STORAGE_KEY);
      if (savedPhone) {
        setPhone(savedPhone);
        setFeedback(`Reminder saved in this browser for ${savedPhone}.`);
      }
    } catch {}
  }, []);

  const handleReminderSubmit = (e) => {
    e.preventDefault();
    const trimmedPhone = phone.trim();
    if (!trimmedPhone || !consent) {
      setFeedback("Please enter a WhatsApp mobile number and agree to receive the reminder.");
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, trimmedPhone);
    } catch {}
    setFeedback(`Reminder saved in this browser for ${trimmedPhone}.`);
  };

  if (!stylesReady && typeof window !== "undefined" && !window.tailwind) {
    return null;
  }

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
      <div className="min-h-screen w-full max-w-md mx-auto bg-light-surface text-light-on-surface flex flex-col">
        {/* Hero */}
        <section
          aria-label="Wedding video invitation"
          className="relative w-full aspect-[9/16] bg-light-primary-container overflow-hidden"
        >
          <img
            src={HERO_IMAGE_URL}
            alt="Golden hour stone courtyard with cascading white jasmine and brass temple bells"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-light-inverse-surface/55 via-transparent to-light-inverse-surface/90" />

          <header className="absolute top-0 left-0 right-0 z-10 px-page-margin pt-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-inverse-surface/65 border border-light-on-primary/20">
              <span className="font-display text-title-md text-light-on-primary">S2</span>
              <span className="font-label text-label-sm text-light-on-primary/85 uppercase tracking-wider">
                Smart Invite
              </span>
            </div>

            <span className="px-3 py-1.5 rounded-full bg-light-inverse-surface/65 border border-light-on-primary/20 font-label text-label-sm text-light-on-primary tabular-nums uppercase tracking-wider">
              15 · 12 · 26
            </span>
          </header>

          <div className="absolute bottom-0 left-0 right-0 z-10 px-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-md transition-transform duration-state-change hover:scale-[1.02] active:scale-[0.98]"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  play_arrow
                </span>
                <span>Watch Film · 9:16</span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-primary/85 uppercase tracking-widest">
                Wedding Invitation
              </span>
              <h1 className="font-display text-display-lg-mobile text-light-on-primary text-balance">
                S. Arun{" "}
                <span className="italic font-normal text-light-secondary-container">&amp;</span>{" "}
                R. Divya
              </h1>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="px-page-margin py-gutter-xl flex flex-col gap-gutter-xl flex-1">
          <section aria-label="Ceremony date and message" className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-12 items-center gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
              <div className="col-span-4 flex flex-col items-start">
                <span className="font-display text-display-lg text-light-primary tabular-nums leading-none">
                  15
                </span>
                <span className="font-label text-label-md text-light-secondary uppercase tracking-wider mt-1">
                  Dec 2026
                </span>
              </div>

              <div className="col-span-8 pl-gutter-md border-l border-light-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Muhurtham
                </span>
                <p className="font-title text-title-lg text-light-on-surface tabular-nums">
                  Tuesday · 9:00 AM
                </p>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  onwards
                </span>
              </div>
            </div>

            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              We cordially invite you to join us in celebrating our wedding. Your presence will
              make our day truly special.
            </p>

            <a
              href="https://maps.google.com/?q=Lena+Thirumana+Mandapam,+Pudukkottai"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-light-primary text-light-on-primary p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change hover:bg-light-primary-container"
            >
              <div className="flex items-start gap-gutter-sm min-w-0">
                <span
                  className="material-symbols-outlined text-title-lg text-light-on-primary-container mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div className="flex flex-col min-w-0 text-left">
                  <span className="font-label text-label-sm text-light-on-primary-container uppercase tracking-wider">
                    Venue · Tap for Map
                  </span>
                  <span className="font-title text-title-md text-light-on-primary group-hover:underline">
                    Lena Thirumana Mandapam
                  </span>
                  <span className="font-body text-body-md text-light-on-primary/85">
                    Pudukkottai
                  </span>
                </div>
              </div>
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-on-primary/15 text-light-on-primary shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-title-md">north_east</span>
              </span>
            </a>
          </section>

          {/* WhatsApp Reminder */}
          <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md">
            <header className="flex items-start gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-variant text-light-primary shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
              </span>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  WhatsApp Reminder
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Get a reminder one day before the wedding.
                </p>
              </div>
            </header>

            <form onSubmit={handleReminderSubmit} className="flex flex-col gap-gutter-sm">
              <div className="flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant p-1.5 pl-4 gap-gutter-xs focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums select-none shrink-0">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  aria-label="WhatsApp mobile number"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-w-0 bg-transparent border-0 px-2 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change hover:bg-light-primary-container active:scale-[0.98]"
                >
                  Notify me
                </button>
              </div>

              <label className="px-1 inline-flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="h-4 w-4 rounded-sm border-light-outline text-light-primary focus:ring-light-primary focus:ring-offset-0 shrink-0"
                />
                <span className="font-body text-label-md text-light-on-surface-variant text-pretty">
                  I agree to receive one WhatsApp reminder for this wedding.
                </span>
              </label>

              {feedback && (
                <p className="font-body text-label-md text-light-on-surface-variant text-pretty px-1">
                  {feedback}
                </p>
              )}
            </form>
          </article>
        </main>

        <footer className="px-page-margin py-gutter-lg border-t border-light-outline-variant text-center">
          <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            S2 Creative · Creativity that creates impact
          </p>
        </footer>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 bg-light-inverse-surface/80 flex items-center justify-center p-page-margin"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Video Preview"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                S. Arun &amp; R. Divya · 9:16
              </span>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video preview"
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>
            <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-light-primary-container">
              <img
                src={HERO_IMAGE_URL}
                alt="Wedding video preview frame"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-light-inverse-surface/40 flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center">
                <span
                  className="material-symbols-outlined text-display-lg text-light-on-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  movie
                </span>
                <span className="font-body text-body-md text-light-on-primary">
                  Wedding video reel ready
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}