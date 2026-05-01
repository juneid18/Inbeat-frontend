"use client";
import { useState, useEffect, useRef } from "react";

/* ── EQ Bars ─────────────────────────────────────────────────── */
function EqBars({ count = 5, h = [14, 22, 10, 18, 12] }: { count?: number; h?: number[] }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "flex-end", gap: 3 }} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="eq-bar"
          style={{ width: 3, height: h[i % h.length], background: "linear-gradient(to top,#7c3aed,#ec4899)", borderRadius: 3 }}
        />
      ))}
    </span>
  );
}

/* ── Navbar ──────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navStyle: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
    padding: scrolled ? "12px 0" : "20px 0",
    transition: "all 0.4s ease",
    background: scrolled ? "rgba(19,18,28,0.85)" : "transparent",
    backdropFilter: scrolled ? "blur(40px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(40px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(149,141,161,0.08)" : "none",
  };

  const linkStyle: React.CSSProperties = {
    color: "var(--on-surface-var)", fontSize: 14, fontWeight: 600,
    textDecoration: "none", transition: "color 0.2s",
  };

  return (
    <header role="banner" style={navStyle}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div className="pulse-glow" style={{ width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#7c3aed,#aa0266)" }}>
            <EqBars count={5} h={[12, 20, 8, 16, 10]} />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 20, color: "var(--on-bg)", letterSpacing: "-0.03em" }}>inbeat</span>
        </a>

        {/* Desktop links */}
        <nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {[["Features", "#features"], ["Screenshots", "#screenshots"], ["How It Works", "#how-it-works"], ["FAQ", "#faq"]].map(([lbl, href]) => (
            <a key={lbl} href={href} style={linkStyle}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--on-bg)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--on-surface-var)")}
            >{lbl}</a>
          ))}
          <a href="#download" className="btn-primary" style={{ padding: "10px 24px", fontSize: 14, textDecoration: "none" }}>↓ Download Free</a>
        </nav>
      </div>
    </header>
  );
}

/* ── Gallery Section ─────────────────────────────────────────── */
function GalleryItem({ title, type, color, icon }: { title: string; type: string; color: string; icon: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      style={{ 
        flex: "0 0 280px", 
        height: 560, 
        borderRadius: 40, 
        overflow: "hidden", 
        background: "var(--surface)", 
        position: "relative",
        border: "1px solid rgba(255,255,255,0.05)",
        transition: "all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
        transform: hovered ? "scale(1.02) translateY(-10px)" : "scale(1)",
        boxShadow: hovered ? `0 40px 100px -20px ${color}30` : "none"
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${color}20, transparent)`, zIndex: 0 }} />
      {/* "App UI" Mockup */}
      <div style={{ padding: 24, position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
          <div style={{ color: "var(--outline)", fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>INBEAT UI</div>
        </div>
        <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, lineHeight: 1.1, color: "white", marginBottom: 8 }}>{title}</h4>
        <p style={{ fontSize: 12, color: "var(--on-surface-var)", marginBottom: "auto" }}>{type}</p>
        
        {/* Visual Content Placeholder */}
        <div style={{ width: "100%", height: "60%", borderRadius: 20, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: 12, padding: 20 }}>
          <div style={{ width: "100%", height: 120, borderRadius: 12, background: `linear-gradient(135deg, ${color}40, ${color}10)` }} />
          {[1, 2, 3].map(i => (
            <div key={i} style={{ width: i === 3 ? "60%" : "100%", height: 8, borderRadius: 4, background: "rgba(255,255,255,0.05)" }} />
          ))}
          <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
             <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
             <div style={{ flex: 1, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.05)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Testimonials ────────────────────────────────────────────── */
function TestimonialCard({ name, role, content, avatar }: { name: string; role: string; content: string; avatar: string }) {
  return (
    <div className="glass-card" style={{ padding: 32, background: "rgba(41,41,52,0.45)", borderRadius: 24 }}>
      <div style={{ color: "#fbbf24", marginBottom: 16, letterSpacing: 2 }}>★★★★★</div>
      <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--on-bg)", marginBottom: 24, fontStyle: "italic" }}>&quot;{content}&quot;</p>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(124,58,237,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{avatar}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "white" }}>{name}</div>
          <div style={{ fontSize: 12, color: "var(--outline)" }}>{role}</div>
        </div>
      </div>
    </div>
  );
}

const TESTIMONIALS = [
  { name: "Alex Chen", role: "Music Producer", content: "The offline download feature is flawlessly integrated. Best Android music player I've used in years.", avatar: "👨‍💻" },
  { name: "Sarah J.", role: "Daily Commuter", content: "I love the AI mood playlists! It knows exactly what I want to hear on the train every morning.", avatar: "👩‍💼" },
  { name: "Marcus T.", role: "Audiophile", content: "Zero lag, clean UI, and synchronized lyrics make it feel like a premium paid service. Can't believe it's free.", avatar: "🎧" },
];

/* ── Phone Mockup ────────────────────────────────────────────── */
function PhoneMockup() {
  return (
    <div className="phone-float" style={{ position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: "-40%", background: "radial-gradient(ellipse at center,rgba(124,58,237,0.5) 0%,rgba(170,2,102,0.2) 45%,transparent 70%)", filter: "blur(30px)", pointerEvents: "none" }} />
      <div style={{ position: "relative", width: 275, height: 556, borderRadius: 48, overflow: "hidden", background: "linear-gradient(160deg,#1f1f2e 0%,#13121c 100%)", border: "1.5px solid rgba(210,187,255,0.12)", boxShadow: "0 0 100px rgba(124,58,237,0.35), 0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)" }}>
        {/* Status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px 8px" }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 700 }}>9:41</span>
          <div style={{ width: 80, height: 22, borderRadius: 11, background: "rgba(0,0,0,0.5)" }} />
          <div style={{ width: 12, height: 8, borderRadius: 2, background: "rgba(210,187,255,0.45)" }} />
        </div>

        {/* Album art */}
        <div style={{ margin: "8px 20px", borderRadius: 20, overflow: "hidden", height: 165 }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#3d0080 0%,#8b004a 50%,#1a0040 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", border: "6px solid rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle,#0d0d17 30%,rgba(124,58,237,0.25) 70%,#0d0d17 100%)" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
            </div>
            <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 3 }}>
              {[22, 38, 16, 42, 28, 35, 18, 30, 24, 20].map((h, i) => (
                <span key={i} className="eq-bar" style={{ width: 3, height: h, background: "rgba(255,255,255,0.3)", borderRadius: 2, animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>
        </div>

        {/* Track info */}
        <div style={{ padding: "16px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Starboy</div>
              <div style={{ color: "var(--on-surface-var)", fontSize: 11, marginTop: 3 }}>The Weeknd · 3:50</div>
            </div>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#d2bbff", fontSize: 16 }}>♡</div>
          </div>
          {/* Progress */}
          <div style={{ marginTop: 16, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.08)" }}>
            <div className="progress-fill" style={{ height: "100%", borderRadius: 2, background: "linear-gradient(90deg,#7c3aed,#ec4899)", width: "42%" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, color: "var(--outline)", fontSize: 10 }}>
            <span>1:34</span><span>3:50</span>
          </div>
          {/* Controls */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, padding: "0 4px" }}>
            {["⇄", "⏮", "⏸", "⏭", "↻"].map((icon, i) =>
              i === 2 ? (
                <div key={i} style={{ width: 54, height: 54, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#aa0266)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "white" }}>{icon}</div>
              ) : (
                <span key={i} style={{ fontSize: 18, color: "rgba(210,187,255,0.65)", cursor: "pointer" }}>{icon}</span>
              )
            )}
          </div>
        </div>

        {/* Bottom nav */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 64, display: "flex", justifyContent: "space-around", alignItems: "center", background: "rgba(13,13,23,0.85)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(149,141,161,0.08)" }}>
          {[["🏠", false], ["🔍", false], ["🎵", true], ["❤️", false], ["👤", false]].map(([icon, active], i) => (
            <span key={i} style={{ fontSize: 20, opacity: active ? 1 : 0.3 }}>{icon as string}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Feature Card ────────────────────────────────────────────── */
const FEAT_COLORS = ["#7c3aed","#ec4899","#f59e0b","#10b981","#3b82f6","#a855f7","#ef4444","#06b6d4","#f97316"];
function FeatureCard({ icon, title, desc, idx }: { icon: string; title: string; desc: string; idx: number }) {
  const color = FEAT_COLORS[idx % FEAT_COLORS.length];
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="glass-card"
      style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16, transition: "transform 0.3s ease, box-shadow 0.3s ease", transform: hovered ? "translateY(-4px)" : "translateY(0)", boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.4)` : "none", background: "rgba(41,41,52,0.55)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, background: `${color}18`, boxShadow: `0 0 0 1px ${color}30`, flexShrink: 0 }}>{icon}</div>
      <div>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--on-bg)", marginBottom: 8, letterSpacing: "-0.01em" }}>{title}</h3>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--on-surface-var)" }}>{desc}</p>
      </div>
    </div>
  );
}

/* ── FAQ Item ────────────────────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card" style={{ overflow: "hidden", borderRadius: 16, cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", gap: 16 }}>
        <span style={{ fontWeight: 600, fontSize: 14, color: "var(--on-bg)" }}>{q}</span>
        <span style={{ color: "var(--primary)", fontSize: 24, flexShrink: 0, lineHeight: 1, transform: open ? "rotate(45deg)" : "none", transition: "transform 0.3s ease", display: "block" }}>+</span>
      </div>
      {open && (
        <div style={{ padding: "0 24px 20px", fontSize: 14, lineHeight: 1.7, color: "var(--on-surface-var)", borderTop: "1px solid rgba(149,141,161,0.08)", paddingTop: 16, marginTop: 0 }}>
          {a}
        </div>
      )}
    </div>
  );
}

/* ── Fade-up hook ─────────────────────────────────────────────── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Data ─────────────────────────────────────────────────────── */
const FEATURES = [
  { icon: "⬇️", title: "True Offline Downloads", desc: "Save any song directly to your Android device. Listen anywhere — subway, mountains, airplane — zero Wi-Fi needed, ever." },
  { icon: "🤖", title: "AI Mood Playlists", desc: "Tell Inbeat how you feel. An AI curates a perfect playlist in seconds — Happy, Focused, Heartbreak, or Euphoric." },
  { icon: "🎤", title: "Live Karaoke Lyrics", desc: "Word-by-word synced lyrics powered by LRCLIB scroll in perfect time with the music. Sing along, anywhere." },
  { icon: "🧬", title: "Listening DNA", desc: "A beautiful radar chart of your genre preferences, mood trends, and top artists — your music identity, visualized." },
  { icon: "📈", title: "Real-Time Downloads", desc: "Live percentage progress bars in both the player and your library. No mystery spinners, ever." },
  { icon: "🌙", title: "Mood Journal", desc: "Log how music makes you feel each day. A 7-day emotional heatmap builds a story only you can tell." },
  { icon: "🔥", title: "Trending & Mixes", desc: "Constantly refreshed global charts, genre mixes, and mood tiles keep your discovery feed alive." },
  { icon: "🎵", title: "Smart Library", desc: "Liked songs, offline tracks, playlists, recently played — organized beautifully with instant search." },
  { icon: "🚀", title: "Zero Lag Performance", desc: "Granular state management — only what changes gets re-rendered. Buttery-smooth 60fps. Always." },
];

const FAQS = [
  { q: "Is Inbeat really free?", a: "Yes, completely. No hidden charges, no premium tier, no subscription. Inbeat is a passion project — download, use, and enjoy for free." },
  { q: "How do offline downloads work?", a: "Tap the download icon on any song. Inbeat saves high-quality audio directly to your device's private storage. Play it anytime — even in airplane mode — with zero buffering." },
  { q: "Does the app work without internet?", a: "Yes! Any song you've downloaded plays perfectly offline. Your library, playlists, and offline tracks are stored locally on your device." },
  { q: "What Android version do I need?", a: "Inbeat requires Android 8.0 (Oreo) or higher. It runs smoothly on most modern phones and tablets." },
  { q: "How do I install an APK on Android?", a: "Download the file, tap it, and Android will ask to enable 'Install from unknown sources' — tap Allow. The app installs in seconds. This is completely safe." },
  { q: "How does the AI mood playlist work?", a: "Open the Mood Journal, pick your current emotion, and the AI instantly generates a personalized playlist curated purely for that vibe." },
  { q: "Are the lyrics synchronized?", a: "Yes! Inbeat uses LRCLIB, the standard for open synced lyrics. Lines highlight in real-time as the song plays." },
];

/* ── Page ─────────────────────────────────────────────────────── */
export default function HomePage() {
  const heroRef  = useFadeUp();
  const featRef  = useFadeUp();
  const stepsRef = useFadeUp();
  const ctaRef   = useFadeUp();
  const faqRef   = useFadeUp();

  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", paddingTop: 100, paddingBottom: 80, background: "var(--bg)" }}>
        <div className="orb" style={{ width: 700, height: 700, top: -200, left: -250, background: "radial-gradient(circle,rgba(124,58,237,0.28) 0%,transparent 70%)" }} />
        <div className="orb" style={{ width: 500, height: 500, bottom: -100, right: -150, background: "radial-gradient(circle,rgba(170,2,102,0.22) 0%,transparent 70%)" }} />

        <div ref={heroRef} className="fade-up" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 64, justifyContent: "center" }}>
          {/* Left copy */}
          <div style={{ flex: "1 1 420px", maxWidth: 560 }}>
            <div className="pill-badge" style={{ marginBottom: 28 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "inline-block", flexShrink: 0 }} />
              Free · No Subscription · Android APK
            </div>

            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(3rem,8vw,5.5rem)", lineHeight: 1.0, letterSpacing: "-0.03em", color: "var(--on-bg)", margin: "0 0 24px" }}>
              Feel Every<br />
              <span className="shimmer">Beat.</span>
            </h1>

            <p style={{ fontSize: 18, lineHeight: 1.7, color: "var(--on-surface-var)", marginBottom: 40, maxWidth: 480 }}>
              Premium music with <strong style={{ color: "var(--on-bg)", fontWeight: 700 }}>offline downloads</strong>, AI mood playlists, live karaoke lyrics, and your personal listening DNA — all completely free.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
              <a id="download" href="/inbeat.apk" download className="btn-primary pulse-glow" style={{ padding: "16px 32px", fontSize: 16, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
                <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} aria-hidden><path d="M12 16l-6-6h4V4h4v6h4l-6 6z" /><rect x="4" y="18" width="16" height="2" rx="1" /></svg>
                Download APK — Free
              </a>
              <a href="#features" className="btn-glass" style={{ padding: "16px 32px", fontSize: 16, display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                Explore Features <span>↓</span>
              </a>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, fontSize: 14, color: "var(--outline)" }}>
              <span style={{ color: "#fbbf24", letterSpacing: 2 }}>★★★★★</span>
              <span>5.0 Rating</span>
              <span style={{ width: 1, height: 14, background: "var(--outline-var)", display: "inline-block" }} />
              <span>Android 8.0+</span>
              <span style={{ width: 1, height: 14, background: "var(--outline-var)", display: "inline-block" }} />
              <span>~25 MB</span>
              <span style={{ width: 1, height: 14, background: "var(--outline-var)", display: "inline-block" }} />
              <span>100% Free</span>
            </div>
          </div>

          {/* Phone */}
          <PhoneMockup />
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section style={{ background: "var(--surface-low)", borderTop: "1px solid rgba(149,141,161,0.08)", borderBottom: "1px solid rgba(149,141,161,0.08)", padding: "56px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 32, textAlign: "center" }}>
          {[["∞", "Songs Available"], ["100%", "Free Forever"], ["Offline", "Download & Play"], ["AI", "Mood Playlists"]].map(([v, l]) => (
            <div key={l}>
              <div className="grad-text" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "2.8rem", letterSpacing: "-0.03em" }}>{v}</div>
              <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: "var(--on-surface-var)" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section id="features" style={{ position: "relative", padding: "96px 32px", overflow: "hidden" }}>
        <div className="orb" style={{ width: 600, height: 600, top: -100, right: -200, background: "radial-gradient(circle,rgba(124,58,237,0.18) 0%,transparent 70%)" }} />
        <div ref={featRef} className="fade-up" style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="pill-badge" style={{ marginBottom: 20, display: "inline-flex" }}>Features</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", letterSpacing: "-0.02em", color: "var(--on-bg)", margin: "0 0 20px" }}>
              Everything you need,<br />
              <span className="grad-text">nothing you don&apos;t.</span>
            </h2>
            <p style={{ fontSize: 17, color: "var(--on-surface-var)", maxWidth: 520, margin: "0 auto" }}>
              Inbeat packs studio-grade features into a lightweight app that respects your storage and data plan.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
            {FEATURES.map((f, i) => <FeatureCard key={f.title} {...f} idx={i} />)}
          </div>
        </div>
      </section>

      {/* ── SCREENSHOTS GALLERY ──────────────────────────────── */}
      <section id="screenshots" style={{ padding: "96px 0", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", marginBottom: 56 }}>
           <span className="pill-badge" style={{ marginBottom: 20, display: "inline-flex" }}>UI GALLERY</span>
           <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", letterSpacing: "-0.02em", color: "var(--on-bg)" }}>
             Beautifully <span className="grad-text">simple.</span>
           </h2>
        </div>
        
        {/* Horizontal Scroller */}
        <div style={{ display: "flex", gap: 24, overflowX: "auto", padding: "0 32px 40px", scrollbarWidth: "none" }} className="hide-scrollbar">
          <GalleryItem icon="🏠" title="The Studio" type="Home Dashboard" color="#7c3aed" />
          <GalleryItem icon="⚡" title="Pulse" type="Music Discovery" color="#ec4899" />
          <GalleryItem icon="🌙" title="Moonlight" type="Mood Logging" color="#f59e0b" />
          <GalleryItem icon="🧬" title="DNA" type="Your Profile" color="#10b981" />
          <GalleryItem icon="🎵" title="The Vault" type="Offline Library" color="#3b82f6" />
          <GalleryItem icon="⚖️" title="EQ Max" type="Advanced Player" color="#a855f7" />
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section style={{ padding: "80px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {TESTIMONIALS.map(t => <TestimonialCard key={t.name} {...t} />)}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section id="how-it-works" style={{ background: "var(--surface-low)", padding: "96px 32px" }}>
        <div ref={stepsRef} className="fade-up" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="pill-badge" style={{ marginBottom: 20, display: "inline-flex" }}>How It Works</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", letterSpacing: "-0.02em", color: "var(--on-bg)", margin: 0 }}>
              Three steps to <span className="grad-text">music freedom.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {[
              { step: "01", icon: "⬇️", title: "Download the APK", desc: "Hit the button. The APK is tiny (~25 MB) and installs in seconds on any Android 8.0+ device — no Play Store needed." },
              { step: "02", icon: "🔍", title: "Search & Discover", desc: "Search any song, pick a mood, or let the AI surprise you. Millions of tracks, zero paywalls, zero sign-up." },
              { step: "03", icon: "🎧", title: "Vibe — Offline or Online", desc: "Stream instantly or save for offline. Your library, playlists, and DNA — all stored locally on your device." },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="glass-card" style={{ padding: 36, textAlign: "center", position: "relative", background: "rgba(41,41,52,0.6)" }}>
                <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#aa0266)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 11, color: "#ede0ff" }}>{step}</div>
                <div style={{ fontSize: 40, marginTop: 12, marginBottom: 20 }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--on-bg)", marginBottom: 12 }}>{title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--on-surface-var)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOWNLOAD CTA ─────────────────────────────────────── */}
      <section id="download" style={{ position: "relative", padding: "112px 32px", overflow: "hidden" }}>
        <div className="orb" style={{ width: 900, height: 900, top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(ellipse,rgba(124,58,237,0.35) 0%,rgba(170,2,102,0.18) 40%,transparent 70%)" }} />
        <div ref={ctaRef} className="fade-up" style={{ maxWidth: 720, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="gradient-border-card" style={{ padding: "64px 48px", textAlign: "center" }}>
            <div className="pulse-glow" style={{ width: 64, height: 64, borderRadius: 20, background: "linear-gradient(135deg,#7c3aed,#aa0266)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
              <EqBars count={5} h={[14, 24, 10, 20, 12]} />
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(2.5rem,6vw,4rem)", letterSpacing: "-0.03em", color: "var(--on-bg)", margin: "0 0 16px", lineHeight: 1.05 }}>
              Start listening<br /><span className="shimmer">for free.</span>
            </h2>
            <p style={{ fontSize: 17, color: "var(--on-surface-var)", maxWidth: 420, margin: "0 auto 40px", lineHeight: 1.65 }}>
              No account required. No subscription fees. No ads.<br />Just music — the way it was meant to be heard.
            </p>
            <a href="/inbeat.apk" download className="btn-primary pulse-glow" style={{ padding: "18px 44px", fontSize: 18, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
              <svg viewBox="0 0 24 24" fill="currentColor" width={22} height={22} aria-hidden><path d="M12 16l-6-6h4V4h4v6h4l-6 6z" /><rect x="4" y="18" width="16" height="2" rx="1" /></svg>
              Download Inbeat APK
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, marginTop: 36, fontSize: 14, color: "var(--outline)" }}>
              {["Android 8.0+", "~25 MB", "No account needed", "100% Free"].map(t => (
                <span key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "#34d399", fontWeight: 700 }}>✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section id="faq" style={{ background: "var(--surface-low)", padding: "96px 32px" }}>
        <div ref={faqRef} className="fade-up" style={{ maxWidth: 740, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="pill-badge" style={{ marginBottom: 20, display: "inline-flex" }}>FAQ</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(2rem,5vw,3rem)", letterSpacing: "-0.02em", color: "var(--on-bg)", margin: 0 }}>Got questions?</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map(f => <FaqItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer style={{ background: "var(--surface-lowest)", borderTop: "1px solid rgba(149,141,161,0.07)", padding: "36px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#7c3aed,#aa0266)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <EqBars count={4} h={[10, 16, 8, 14]} />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 18, color: "var(--on-bg)", letterSpacing: "-0.03em" }}>inbeat</span>
          </div>
          <p style={{ fontSize: 13, color: "var(--outline)", textAlign: "center" }}>Made with ❤️ for music lovers everywhere. Free forever.</p>
          <nav style={{ display: "flex", gap: 24, fontSize: 13 }}>
            {[["Features", "#features"], ["Download", "#download"], ["FAQ", "#faq"]].map(([l, h]) => (
              <a key={l} href={h} style={{ color: "var(--outline)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--on-bg)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--outline)")}>{l}</a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
