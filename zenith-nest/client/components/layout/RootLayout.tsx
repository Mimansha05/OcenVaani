import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { HelpCircle, Share2, Home, MessageSquare, Settings, BarChart3 } from "lucide-react";
import { useMemo, useState, useEffect } from "react";

export default function RootLayout() {
  const [faqOpen, setFaqOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setFaqOpen(false);
  }, [location.pathname]);

  const overlayActive = faqOpen;

  const faqItems = useMemo(
    () => [
      { q: "What is an Argo float?" },
      { q: "How is salinity measured in the ocean?" },
      { q: "Show me Argo data visualization for temperature" },
      { q: "What is the average ocean temperature?" },
      { q: "How do ocean currents affect climate?" },
    ],
    [],
  );

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      // eslint-disable-next-line no-alert
      alert("Link copied");
    } catch {
      // eslint-disable-next-line no-alert
      alert("Copy failed");
    }
  };

  const askFaq = (q: string) => {
    navigate(`/chat?prompt=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between pl-20 md:pl-24">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-extrabold text-xl tracking-tight text-primary">
              OceanVaani
            </Link>
            <nav className="hidden md:flex items-center gap-4 ml-6">
              <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link to="/chat" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                AI Chat
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="FAQ"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition"
              onClick={() => setFaqOpen(true)}
            >
              <HelpCircle className="h-5 w-5" />
            </button>
            <button
              aria-label="Share"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition"
              onClick={share}
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 pl-20 md:pl-24">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/80">
        <div className="container py-8 text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Floatchat is an AI-powered ocean data assistant helping researchers visualize and understand the deep blue.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm">
            <a className="text-muted-foreground hover:text-primary" href="#">Privacy</a>
            <a className="text-muted-foreground hover:text-primary" href="#">Terms</a>
            <Link className="text-muted-foreground hover:text-primary" to="/">About</Link>
          </div>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Floatchat. All rights reserved.</p>
        </div>
      </footer>

      {/* Overlay for FAQ */}
      {overlayActive && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setFaqOpen(false)}
        />
      )}

      {/* Glass full-height sidebar */}
      <nav className="fixed inset-y-0 left-0 z-50 w-16 border-r border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,0,0,0.35)]">
        <div className="flex h-full flex-col items-center justify-between py-4">
          <div className="flex flex-col items-center gap-3">
            <button aria-label="Home" onClick={() => navigate("/")} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><Home className="h-5 w-5" /></button>
            <button aria-label="Dashboard" onClick={() => navigate("/dashboard")} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><BarChart3 className="h-5 w-5" /></button>
            <button aria-label="Chat" onClick={() => navigate("/chat")} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><MessageSquare className="h-5 w-5" /></button>
            <button aria-label="FAQ" onClick={() => setFaqOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><HelpCircle className="h-5 w-5" /></button>
            <button aria-label="Share" onClick={share} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><Share2 className="h-5 w-5" /></button>
            <button aria-label="Settings" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 shadow-inner hover:bg-white/20"><Settings className="h-5 w-5" /></button>
          </div>
          <div className="mb-2 h-6 w-6 rounded-full bg-gradient-to-br from-sky to-ocean shadow-[0_0_18px_rgba(59,130,246,0.6)]" />
        </div>
      </nav>

      {/* FAQ Drawer */}
      <aside
        aria-hidden={!faqOpen}
        className={`fixed right-0 top-0 z-50 h-full w-[26rem] max-w-[90vw] border-l bg-sidebar transition-transform duration-300 ${faqOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-primary">Frequently Asked Questions</h2>
            <button
              aria-label="Close FAQ"
              onClick={() => setFaqOpen(false)}
              className="h-8 w-8 inline-flex items-center justify-center rounded text-muted-foreground hover:text-primary hover:bg-primary/10"
            >
              ✕
            </button>
          </div>
          <ul className="space-y-2">
            {faqItems.map((f) => (
              <li key={f.q}>
                <button
                  onClick={() => askFaq(f.q)}
                  className="w-full rounded px-3 py-2 text-left text-foreground/80 hover:text-foreground hover:bg-primary/10"
                >
                  {f.q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
