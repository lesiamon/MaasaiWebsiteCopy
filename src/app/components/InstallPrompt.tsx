import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, X, Share, Plus } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Platform = "android" | "ios" | "other";

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/android/i.test(ua)) return "android";
  return "other";
}

function isInStandaloneMode(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator && (navigator as { standalone?: boolean }).standalone === true)
  );
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showAndroid, setShowAndroid]       = useState(false);
  const [showIOS, setShowIOS]               = useState(false);
  const [installed, setInstalled]           = useState(false);
  const platform = detectPlatform();

  useEffect(() => {
    // Don't show if already installed / standalone
    if (isInStandaloneMode()) return;
    // Don't show if user dismissed this session
    if (sessionStorage.getItem("pwa-prompt-dismissed")) return;

    if (platform === "android") {
      const handler = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
        // Small delay so the page loads first
        setTimeout(() => setShowAndroid(true), 3000);
      };
      window.addEventListener("beforeinstallprompt", handler);
      return () => window.removeEventListener("beforeinstallprompt", handler);
    }

    if (platform === "ios") {
      // Show iOS instructions after 4 s
      const t = setTimeout(() => setShowIOS(true), 4000);
      return () => clearTimeout(t);
    }
  }, [platform]);

  useEffect(() => {
    window.addEventListener("appinstalled", () => {
      setInstalled(true);
      setShowAndroid(false);
      setShowIOS(false);
      setTimeout(() => setInstalled(false), 4000);
    });
  }, []);

  const handleAndroidInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") setInstalled(true);
    setDeferredPrompt(null);
    setShowAndroid(false);
  }, [deferredPrompt]);

  const dismiss = useCallback((which: "android" | "ios") => {
    sessionStorage.setItem("pwa-prompt-dismissed", "1");
    if (which === "android") setShowAndroid(false);
    else setShowIOS(false);
  }, []);

  return (
    <>
      {/* ── Android install banner ── */}
      <AnimatePresence>
        {showAndroid && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed bottom-4 left-4 right-4 z-[9999] max-w-sm mx-auto"
          >
            <div className="bg-white dark:bg-[#2a1810] rounded-2xl shadow-2xl border border-orange-200 dark:border-orange-900 overflow-hidden">
              {/* Maasai beadwork accent bar */}
              <div className="h-1.5 bg-gradient-to-r from-red-600 via-yellow-400 to-green-700" />

              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center flex-shrink-0 shadow-md">
                    <span className="text-white font-bold text-xl font-serif">M</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-[#f5e6d3] text-sm leading-tight">
                      Add Maasai Heritage to your phone
                    </p>
                    <p className="text-xs text-gray-500 dark:text-[#c4956a] mt-0.5">
                      Works offline · No app store needed
                    </p>
                  </div>

                  <button
                    onClick={() => dismiss("android")}
                    className="text-gray-400 hover:text-gray-600 dark:text-[#c4956a] flex-shrink-0 -mt-1 -mr-1 p-1"
                    aria-label="Dismiss"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => dismiss("android")}
                    className="flex-1 py-2 text-sm text-gray-500 dark:text-[#c4956a] rounded-xl border border-gray-200 dark:border-orange-900 hover:bg-gray-50 dark:hover:bg-[#3d2215] transition-colors"
                  >
                    Not now
                  </button>
                  <button
                    onClick={handleAndroidInstall}
                    className="flex-1 py-2 text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Download size={14} />
                    Install
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── iOS instructions sheet ── */}
      <AnimatePresence>
        {showIOS && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-sm"
              onClick={() => dismiss("ios")}
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-[9999] bg-white dark:bg-[#2a1810] rounded-t-3xl shadow-2xl"
            >
              <div className="h-1.5 bg-gradient-to-r from-red-600 via-yellow-400 to-green-700 rounded-t-3xl" />

              {/* Drag handle */}
              <div className="flex justify-center pt-2 pb-1">
                <div className="w-10 h-1 bg-gray-300 dark:bg-orange-900 rounded-full" />
              </div>

              <div className="px-6 pb-8 pt-2">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-[#f5e6d3]">
                    Install on iPhone
                  </h3>
                  <button
                    onClick={() => dismiss("ios")}
                    className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-[#3d2215]"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                <p className="text-sm text-gray-500 dark:text-[#c4956a] mb-5">
                  Add Maasai Heritage to your Home Screen for an app-like experience — no App Store required.
                </p>

                {/* Steps */}
                <div className="space-y-4">
                  <Step number={1} icon={<Share size={18} />} label='Tap the Share button' sub='The box-with-arrow icon at the bottom of Safari' />
                  <Step number={2} icon={<Plus size={18} />} label='"Add to Home Screen"' sub='Scroll down in the share sheet to find this option' />
                  <Step number={3} icon={<span className="font-serif font-bold text-base">M</span>} label='Tap "Add"' sub='The Maasai Heritage icon will appear on your home screen' />
                </div>

                <button
                  onClick={() => dismiss("ios")}
                  className="mt-6 w-full py-3 text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-xl transition-colors"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Installed toast ── */}
      <AnimatePresence>
        {installed && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] bg-green-700 text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2"
          >
            <span>✓</span> Maasai Heritage installed!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Step({ number, icon, label, sub }: { number: number; icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-red-700 text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 dark:text-[#f5e6d3]">
          <span className="text-red-600 dark:text-orange-400">{icon}</span>
          {label}
        </div>
        <p className="text-xs text-gray-500 dark:text-[#c4956a] mt-0.5">{sub}</p>
      </div>
    </div>
  );
}
