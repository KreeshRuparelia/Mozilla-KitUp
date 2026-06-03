import { useState, useEffect, useRef } from "react";

const FC = {
  bg: "#1C1B22",
  cardBg: "rgba(30,29,37,0.85)",
  cardBorder: "#3A3944",
  text: "#FBFBFE",
  textSecondary: "#9A99A5",
  accent: "#7B73E9",
  teal: "#3DDBD9",
  separator: "rgba(255,255,255,0.08)",
  inputBg: "#42414D",
  green: "#30E60B",
  sheetBg: "#2B2A33",
  sheetCard: "#3A3944",
  cyan: "#00DDFF",
};

const WALLPAPERS = [
  {
    id: "default",
    name: "Default",
    bg: "linear-gradient(180deg, #1C1B22 0%, #2B2A33 100%)",
    thumb: "linear-gradient(180deg, #2B2A33 0%, #3A3944 100%)",
  },
  {
    id: "lavender",
    name: "Lavender",
    bg: "linear-gradient(135deg, #E8C8F8 0%, #D4A0E8 30%, #C088D8 50%, #A8B8F0 80%, #C8D0F8 100%)",
    thumb: "linear-gradient(135deg, #E8C8F8 0%, #C088D8 50%, #A8B8F0 100%)",
  },
  {
    id: "cyan-wave",
    name: "Cyan Wave",
    bg: "linear-gradient(150deg, #40E0D0 0%, #00CED1 30%, #48D1CC 50%, #87CEEB 80%, #B0E0E6 100%)",
    thumb: "linear-gradient(150deg, #40E0D0 0%, #00CED1 50%, #87CEEB 100%)",
  },
  {
    id: "peach",
    name: "Peach",
    bg: "linear-gradient(160deg, #FFB088 0%, #FFA07A 30%, #FF8C94 50%, #FFB6C1 80%, #FFC8A0 100%)",
    thumb: "linear-gradient(160deg, #FFB088 0%, #FF8C94 50%, #FFB6C1 100%)",
  },
  {
    id: "mint",
    name: "Mint",
    bg: "linear-gradient(145deg, #B8E8C8 0%, #A0D8B0 30%, #90D0A0 50%, #C8E0B8 80%, #D8F0D0 100%)",
    thumb: "linear-gradient(145deg, #B8E8C8 0%, #A0D8B0 50%, #C8E0B8 100%)",
  },
  {
    id: "silk",
    name: "Silk",
    bg: "linear-gradient(155deg, #C8D0E8 0%, #B0B8D8 30%, #D0C0E0 50%, #E0D0F0 80%, #C8C0D8 100%)",
    thumb: "linear-gradient(155deg, #C8D0E8 0%, #D0C0E0 50%, #E0D0F0 100%)",
  },
];

const SUGGESTED_PROMPTS = [
  "What are some cool Firefox features?",
  "Can I sync across devices?",
  "How do I change my wallpaper?",
  "How much safer is Firefox?",
  "How does Firefox protect me?",
];

const DEFAULT_RESPONSES = {
  "What are some cool Firefox features?":
    "One simple but impactful Firefox iOS feature is Shake to Summarize, which lets users quickly get a short summary of any webpage just by shaking their phone. Instead of reading through long articles on a small screen, users can instantly understand the key points and decide whether the content is worth their time. It's a fast, intuitive interaction that feels natural on mobile and adds immediate value, especially for users who browse frequently or skim content on the go. Next time you're looking up a recipe, or reading a long article, try it out!\n\nWould you like to hear about another feature?",
  "Can I sync across devices?":
    "Yes! Firefox Sync makes it seamless. Because you can choose what to sync -- bookmarks, history, passwords, open tabs, and more.\n\nThis means, the next time you sign in on your other devices with the same account, all your data stays in sync automatically. You can even send tabs between devices instantly!\n\nWould you like me to show you how to set this up?",
  "How much safer is Firefox?":
    "Firefox is built with privacy as a core principle. Here's what sets it apart:\n\n• **No data selling** -- Mozilla is a non-profit and doesn't sell your personal data.\n• **Enhanced Tracking Protection** is on by default, blocking over 2,000 trackers.\n• **DNS over HTTPS** encrypts your DNS requests so your ISP can't see what sites you visit.\n• **Open source** -- anyone can inspect the code, so there are no hidden surprises.\n\nCompared to other major browsers, Firefox gives you significantly more control over your privacy.",
};

const WALLPAPER_KEYWORDS = ["wallpaper", "background", "theme", "change wallpaper", "home screen", "homepage look", "customize"];
function isWallpaperQuestion(t) { return WALLPAPER_KEYWORDS.some(k => t.toLowerCase().includes(k)); }
const FIREFOX_LOGO_IMAGE_SRC = "/branding/firefox-logo.svg";
const KIT_FOX_IMAGE_SRC = "/branding/kit-fox.png";
const TOUR_HIGHLIGHT_BG = "rgba(255, 208, 84, 0.28)";
const TOUR_HIGHLIGHT_BORDER = "rgba(255, 208, 84, 0.36)";
const TOUR_HIGHLIGHT_SHADOW = "0 10px 30px rgba(255, 208, 84, 0.14)";

/* Kit fox mascot - cute sitting fox with orange/pink gradient */
function KitFoxSvg({ size = 80 }) {
  const s = size / 120;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kitBody" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FF9500" />
          <stop offset="50%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#E8356D" />
        </linearGradient>
        <linearGradient id="kitTail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB833" />
          <stop offset="40%" stopColor="#FF8800" />
          <stop offset="100%" stopColor="#E8356D" />
        </linearGradient>
        <linearGradient id="kitChest" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFD06B" />
          <stop offset="100%" stopColor="#FFB040" />
        </linearGradient>
      </defs>
      {/* Tail - big swooping curl */}
      <path d="M28 70 Q10 50 20 30 Q28 18 40 25 Q32 35 30 50 Q28 60 35 68 Z" fill="url(#kitTail)" />
      {/* Body */}
      <ellipse cx="60" cy="82" rx="24" ry="28" fill="url(#kitBody)" />
      {/* Chest */}
      <ellipse cx="60" cy="88" rx="14" ry="18" fill="url(#kitChest)" />
      {/* Head */}
      <ellipse cx="60" cy="44" rx="22" ry="20" fill="#FF9500" />
      {/* Ears */}
      <polygon points="42,34 34,10 52,28" fill="#FF8000" />
      <polygon points="78,34 86,10 68,28" fill="#FF8000" />
      <polygon points="43,32 37,15 50,28" fill="#FFD06B" />
      <polygon points="77,32 83,15 70,28" fill="#FFD06B" />
      {/* Face - lighter patch */}
      <ellipse cx="60" cy="48" rx="14" ry="11" fill="#FFB845" />
      {/* Eyes */}
      <circle cx="52" cy="42" r="3.2" fill="#4A1D6A" />
      <circle cx="68" cy="42" r="3.2" fill="#4A1D6A" />
      <circle cx="53" cy="41" r="1.1" fill="white" opacity="0.8" />
      <circle cx="69" cy="41" r="1.1" fill="white" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="60" cy="49" rx="2.5" ry="1.8" fill="#4A1D6A" />
      {/* Mouth */}
      <path d="M57 51.5 Q60 54 63 51.5" stroke="#4A1D6A" strokeWidth="1" fill="none" />
      {/* Paws */}
      <ellipse cx="48" cy="108" rx="7" ry="4" fill="#5A2D6A" opacity="0.7" />
      <ellipse cx="72" cy="108" rx="7" ry="4" fill="#5A2D6A" opacity="0.7" />
    </svg>
  );
}

/* Firefox logo - flame globe icon matching actual branding */
function FirefoxLogoSvg({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="flameA" cx="0.82" cy="0.16" r="0.9" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#FFBD4F" />
          <stop offset="50%" stopColor="#FF980E" />
          <stop offset="100%" stopColor="#FF3750" />
        </radialGradient>
        <radialGradient id="globeG" cx="0.4" cy="0.4" r="0.65" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#B833E1" />
          <stop offset="50%" stopColor="#9059FF" />
          <stop offset="100%" stopColor="#7542E5" />
        </radialGradient>
        <linearGradient id="flameB" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#FFF44F" />
          <stop offset="30%" stopColor="#FF980E" />
          <stop offset="60%" stopColor="#FF3750" />
          <stop offset="100%" stopColor="#EB0878" />
        </linearGradient>
      </defs>
      {/* Outer flame */}
      <path d="M478 256c0 122-99 221-222 221S35 378 35 256c0-60 24-115 63-155 0 30 12 62 35 80-5-50 20-100 60-140 10-10 22-20 35-28-5 30 5 60 25 82 30-70 90-110 140-120-20 40-15 85 10 120 15 20 35 32 55 35 10 1 20-1 28-5 8 30 12 62 12 95-2 20-6 38-12 56-2-20-10-38-22-50 5 30 0 60-15 85-10 15-25 28-42 35 20-35 25-78 12-115-20 30-50 50-85 55 40-25 65-70 65-120 0-15-3-30-8-43-15 25-38 45-65 55 10-20 15-42 12-65-8 15-20 28-35 38 5-25 2-50-10-72-30 50-75 95-75 155z" fill="url(#flameB)" />
      {/* Globe */}
      <circle cx="256" cy="280" r="130" fill="url(#globeG)" />
      {/* Inner flame highlight */}
      <path d="M200 200c20-30 50-50 80-55-10 20-5 45 10 62 10-30 30-50 55-60-8 20-2 42 12 58 8 10 18 15 28 16-15 35-50 60-90 60-55 0-100-45-100-100 0-10 2-20 5-28z" fill="url(#flameA)" opacity="0.3" />
    </svg>
  );
}

function KitFox({ size = 80, alt = "Kit fox" }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return <KitFoxSvg size={size} />;
  }

  return (
    <img
      src={KIT_FOX_IMAGE_SRC}
      alt={alt}
      width={size}
      height={size}
      onError={() => setImageError(true)}
      style={{ width: size, height: size, objectFit: "contain", display: "block" }}
    />
  );
}

function FirefoxLogo({ size = 36, alt = "Firefox logo" }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return <FirefoxLogoSvg size={size} />;
  }

  return (
    <img
      src={FIREFOX_LOGO_IMAGE_SRC}
      alt={alt}
      width={size}
      height={size}
      onError={() => setImageError(true)}
      style={{ width: size, height: size, objectFit: "contain", display: "block" }}
    />
  );
}

function StatusBar() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      let h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, "0");
      h = h % 12 || 12;
      setTime(`${h}:${m}`);
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "8px 20px 4px", fontSize: 14, fontWeight: 600, color: FC.text,
    }}>
      <span>{time || "9:41"}</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
          <rect x="9" y="2" width="3" height="10" rx="0.5" opacity="0.4" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" opacity="0.3" />
        </svg>
        <svg width="15" height="12" viewBox="0 0 15 12" fill="white">
          <path d="M7.5 3.5C9.5 3.5 11.3 4.3 12.6 5.6L14 4.2C12.3 2.5 10 1.5 7.5 1.5S2.7 2.5 1 4.2L2.4 5.6C3.7 4.3 5.5 3.5 7.5 3.5Z" />
          <path d="M7.5 7C8.6 7 9.6 7.4 10.4 8.1L11.8 6.7C10.6 5.6 9.1 5 7.5 5S4.4 5.6 3.2 6.7L4.6 8.1C5.4 7.4 6.4 7 7.5 7Z" />
          <circle cx="7.5" cy="10.5" r="1.5" />
        </svg>
        <div style={{
          width: 25, height: 12, border: "1px solid rgba(255,255,255,0.4)",
          borderRadius: 3, padding: 1, position: "relative",
        }}>
          <div style={{ width: "45%", height: "100%", background: "#FFD60A", borderRadius: 1.5 }} />
        </div>
      </div>
    </div>
  );
}

function IntroScreen({ onContinue, onSkip }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #2A0646 0%, #210638 100%)", zIndex: 60, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 110, left: -60, width: 180, height: 70, background: "rgba(132, 45, 215, 0.5)", borderRadius: 999, filter: "blur(4px)" }} />
      <div style={{ position: "absolute", bottom: 150, right: -50, width: 180, height: 90, background: "rgba(109, 32, 199, 0.45)", borderRadius: 999, filter: "blur(6px)" }} />
      <div style={{ position: "absolute", bottom: 40, left: -30, width: 220, height: 120, background: "rgba(94, 20, 176, 0.35)", borderRadius: "50%", filter: "blur(10px)" }} />

      <StatusBar />

      <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px 22px 0" }}>
        <button
          type="button"
          onClick={onSkip}
          style={{
            background: "rgba(94, 92, 107, 0.9)", border: "1px solid rgba(255,255,255,0.16)", color: FC.text,
            borderRadius: 22, padding: "10px 18px", fontSize: 17, fontWeight: 600, cursor: "pointer",
          }}
        >
          Skip
        </button>
      </div>

      <div style={{ padding: "26px 18px 78px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{
          background: "#4B4A57", borderRadius: 32, minHeight: 0, padding: "44px 22px 24px",
          display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
          boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
        }}>
          <div style={{ color: FC.text, fontSize: 30, lineHeight: 1.2, fontWeight: 300, letterSpacing: -0.9, maxWidth: 270 }}>
            Learn about how Firefox is better
          </div>
          <div style={{ marginTop: 34, marginBottom: 72 }}>
            <KitFox size={220} alt="Kit fox mascot" />
          </div>
          <button
            type="button"
            onClick={onContinue}
            style={{
              marginTop: "auto", width: "100%", border: "1px solid rgba(255,255,255,0.22)", background: "#1DB4F0",
              color: "#111", borderRadius: 28, padding: "16px 20px", fontSize: 22, fontWeight: 500, cursor: "pointer",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
          >
            Continue
          </button>
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, display: "flex", justifyContent: "center", gap: 10 }}>
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.35)" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.35)" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.95)" }} />
      </div>
    </div>
  );
}

/* ===================== HOMEPAGE ===================== */
function HomeScreen({ onMenuOpen, wallpaper, highlightMenuButton }) {
  const wp = WALLPAPERS.find(w => w.id === wallpaper) || WALLPAPERS[0];
  const bookmarks = [
    { name: "Mozilla Connect", icon: "M", color: "#E66000" },
    { name: "Mozilla.Org", icon: "m", color: "#000000" },
    { name: "Wikipedia", icon: "W", color: "#636466" },
  ];

  return (
    <div style={{ background: wp.bg, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <StatusBar />

      {/* Firefox logo */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 40, marginBottom: 32 }}>
        <FirefoxLogo size={40} />
        <span style={{ color: FC.text, fontSize: 26, fontWeight: 600, letterSpacing: -0.3 }}>Firefox</span>
      </div>

      {/* Bookmarks */}
      <div style={{ padding: "0 20px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: FC.text, fontSize: 20, fontWeight: 700 }}>Bookmarks</span>
          <span style={{ color: FC.teal, fontSize: 16, fontWeight: 500 }}>Show All</span>
        </div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
          {bookmarks.map((b, i) => (
            <div key={i} style={{
              minWidth: 150, height: 100, borderRadius: 12,
              background: "rgba(30,29,37,0.82)", border: "1px solid rgba(255,255,255,0.1)",
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
              padding: "16px 12px", gap: 8,
            }}>
              <span style={{ fontSize: 28, color: b.color, fontWeight: 700 }}>{b.icon}</span>
              <span style={{ color: FC.text, fontSize: 12, opacity: 0.9 }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ background: "rgba(28,27,34,0.75)", backdropFilter: "blur(20px)", borderTop: `0.5px solid ${FC.separator}` }}>
        <div style={{ padding: "10px 16px 8px" }}>
          <div style={{
            background: "rgba(66,65,77,0.7)", borderRadius: 12, padding: "12px 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: FC.textSecondary, fontSize: 16 }}>Search or enter address</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 24px 26px" }}>
          <button style={{ background: "none", border: "none", padding: 6, opacity: 0.35 }}>
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M16 5L8 12L16 19" stroke={FC.text} strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
          </button>
          <button style={{ background: "none", border: "none", padding: 6, opacity: 0.35 }}>
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M8 5L16 12L8 19" stroke={FC.text} strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
          </button>
          <button style={{ background: "none", border: "none", padding: 6 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke={FC.text} strokeWidth="2.2" />
              <line x1="16" y1="16" x2="21" y2="21" stroke={FC.text} strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
          <button onClick={onMenuOpen} style={{
            background: highlightMenuButton ? TOUR_HIGHLIGHT_BG : "none",
            border: highlightMenuButton ? `1px solid ${TOUR_HIGHLIGHT_BORDER}` : "none",
            padding: 10, margin: -4, borderRadius: 999, cursor: "pointer",
            boxShadow: highlightMenuButton ? TOUR_HIGHLIGHT_SHADOW : "none",
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill={FC.text}>
              <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" />
            </svg>
          </button>
          <button style={{ background: "none", border: "none", padding: 6 }}>
            <div style={{
              width: 22, height: 22, border: `2px solid ${FC.text}`, borderRadius: 5,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: FC.text,
            }}>1</div>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================== BOTTOM SHEET MENU ===================== */
function MenuSheet({ onClose, onSettings, highlightSettingsButton }) {
  const menuTabs = [
    { label: "Bookmarks", icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.text} strokeWidth="1.8"><path d="M5 3h12a1 1 0 011 1v15l-7-4-7 4V4a1 1 0 011-1z" /></svg> },
    { label: "History", icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.text} strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="M11 6v6l4 2" strokeLinecap="round" /></svg> },
    { label: "Downloads", icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.text} strokeWidth="1.8"><path d="M11 3v12M6 11l5 5 5-5M4 19h14" strokeLinecap="round" strokeLinejoin="round" /></svg> },
    { label: "Passwords", icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.text} strokeWidth="1.8"><circle cx="8" cy="10" r="3" /><path d="M11 10h8M16 7v6M19 8v4" strokeLinecap="round" /></svg> },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
      <div style={{ position: "relative", zIndex: 21, background: FC.sheetBg, borderRadius: "16px 16px 0 0", padding: "12px 16px 34px", animation: "slideUp 0.3s ease-out" }}>
        <div style={{ width: 36, height: 5, background: "rgba(255,255,255,0.2)", borderRadius: 3, margin: "0 auto 18px" }} />
        <div style={{ display: "flex", background: FC.sheetCard, borderRadius: 12, padding: 4, marginBottom: 14 }}>
          {menuTabs.map((tab, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "10px 4px", borderRadius: 8 }}>
              {tab.icon}
              <span style={{ color: FC.text, fontSize: 10, fontWeight: 500 }}>{tab.label}</span>
            </div>
          ))}
        </div>
        <div style={{ background: FC.sheetCard, borderRadius: 12, padding: "14px 16px", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}>
          <div style={{ textAlign: "left" }}>
            <div style={{ color: FC.text, fontSize: 15, fontWeight: 500 }}>user@email.com</div>
            <div style={{ color: FC.textSecondary, fontSize: 13, marginTop: 2 }}>Manage what you back up and sync</div>
          </div>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={FC.textSecondary} strokeWidth="1.5" /><circle cx="12" cy="9" r="3" stroke={FC.textSecondary} strokeWidth="1.5" /><path d="M5.5 19.5C6.5 16.5 9 15 12 15s5.5 1.5 6.5 4.5" stroke={FC.textSecondary} strokeWidth="1.5" /></svg>
        </div>
        <button onClick={onSettings} style={{
          background: FC.sheetCard, borderRadius: 12, padding: "14px 16px", width: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          border: highlightSettingsButton ? `1px solid ${TOUR_HIGHLIGHT_BORDER}` : "none",
          cursor: "pointer", boxShadow: highlightSettingsButton ? TOUR_HIGHLIGHT_SHADOW : "none",
          backgroundImage: highlightSettingsButton ? `linear-gradient(0deg, ${TOUR_HIGHLIGHT_BG}, ${TOUR_HIGHLIGHT_BG})` : "none",
        }}>
          <span style={{ color: FC.text, fontSize: 16, fontWeight: 500 }}>Settings</span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.textSecondary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 14a3 3 0 100-6 3 3 0 000 6z" />
            <path d="M18.7 13.7a1.5 1.5 0 00.3 1.65l.05.05a1.82 1.82 0 11-2.57 2.57l-.05-.05a1.5 1.5 0 00-1.65-.3 1.5 1.5 0 00-.91 1.37v.15a1.82 1.82 0 01-3.64 0v-.08a1.5 1.5 0 00-.98-1.37 1.5 1.5 0 00-1.65.3l-.05.05a1.82 1.82 0 11-2.57-2.57l.05-.05a1.5 1.5 0 00.3-1.65 1.5 1.5 0 00-1.37-.91h-.15a1.82 1.82 0 010-3.64h.08a1.5 1.5 0 001.37-.98 1.5 1.5 0 00-.3-1.65l-.05-.05a1.82 1.82 0 112.57-2.57l.05.05a1.5 1.5 0 001.65.3h.07a1.5 1.5 0 00.91-1.37v-.15a1.82 1.82 0 013.64 0v.08a1.5 1.5 0 00.91 1.37 1.5 1.5 0 001.65-.3l.05-.05a1.82 1.82 0 112.57 2.57l-.05.05a1.5 1.5 0 00-.3 1.65v.07a1.5 1.5 0 001.37.91h.15a1.82 1.82 0 010 3.64h-.08a1.5 1.5 0 00-1.37.91z" />
          </svg>
        </button>
      </div>
      <style>{`@keyframes slideUp { from{transform:translateY(100%)} to{transform:translateY(0)} }`}</style>
    </div>
  );
}

/* ===================== SETTINGS ===================== */
function SettingsScreen({ onClose, onKitUp, onShowTour, highlightKitUp, animateIn = true }) {
  const generalRows = [
    { label: "Browsing" },
    { label: "Search", value: "Google" },
    { label: "New Tab", value: "Firefox Home" },
    { label: "Homepage", value: "Firefox Home" },
    { label: "Appearance" },
    { label: "Address Bar" },
    { label: "App Icon" },
    { label: "Page Summaries" },
    { label: "Translation", value: "On" },
    { label: "Siri Shortcuts" },
  ];
  const privacyRows = [
    { label: "Autofills & Passwords", arrow: true },
    { label: "Data Management", arrow: true },
    { id: "closePrivateTabs", label: "Close Private Tabs", subtitle: "When Leaving Private Browsing", kind: "toggle" },
    { label: "Tracking Protection", value: "Standard", arrow: true },
    { label: "Notifications", arrow: true },
    { label: "Privacy Notice", arrow: false },
  ];
  const supportRows = [
    { label: "Show Tour", action: onShowTour },
    { label: "Send Feedback", arrow: false },
    {
      id: "whatsappLink",
      label: "Include Firefox Download Link on WhatsApp Shares",
      subtitle: "Spread the word about Firefox every time you share a link on WhatsApp.",
      kind: "toggle",
      defaultOn: false,
    },
    {
      id: "technicalData",
      label: "Send Technical and Interaction Data",
      subtitle: "Data about your device, hardware configuration, and usage helps us improve Firefox features, performance and stability.",
      learnMore: true,
      kind: "toggle",
    },
    {
      id: "featureStudies",
      label: "Allow Feature Studies",
      subtitle: "Firefox randomly selects users to test features, which improves quality for everyone.",
      learnMore: true,
      kind: "toggle",
    },
    {
      id: "remoteImprovements",
      label: "Allow Remote Improvements",
      subtitle: "Firefox will improve features, performance, and stability between updates. Changes applied remotely.",
      learnMore: true,
      kind: "toggle",
    },
    {
      id: "dailyUsagePing",
      label: "Daily Usage Ping",
      subtitle: "This helps Mozilla to estimate active users.",
      learnMore: true,
      kind: "toggle",
    },
    {
      id: "crashReports",
      label: "Automatically Send Crash Reports",
      subtitle: "This helps us diagnose and fix issues with the browser.",
      learnMore: true,
      kind: "toggle",
    },
    { label: "Help", arrow: false },
  ];
  const aboutRows = [
    { label: "Rate on App Store", arrow: false },
    { label: "Firefox 149.2 (69775)", arrow: false },
    { label: "Licenses", arrow: false },
    { label: "Terms of Use", arrow: false },
  ];
  const [toggleValues, setToggleValues] = useState({
    closePrivateTabs: true,
    whatsappLink: true,
    technicalData: true,
    featureStudies: true,
    remoteImprovements: true,
    dailyUsagePing: true,
    crashReports: true,
  });

  const toggleSwitch = (checked) => (
    <div
      style={{
        width: 74, height: 34, borderRadius: 999, background: checked ? "linear-gradient(180deg, #27B4F6 0%, #109BEA 100%)" : "rgba(255,255,255,0.18)",
        display: "flex", alignItems: "center", justifyContent: checked ? "flex-end" : "flex-start", padding: 4, boxSizing: "border-box",
        flexShrink: 0, boxShadow: checked ? "inset 0 1px 0 rgba(255,255,255,0.25)" : "inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      <div style={{
        width: 26, height: 26, borderRadius: 999, background: "#F7F7F8", boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
      }} />
    </div>
  );

  const renderRows = (rows) => (
    <div style={{ background: FC.sheetCard, borderRadius: 18, overflow: "hidden", marginBottom: 28 }}>
      {rows.map((row, index) => {
        const checked = row.kind === "toggle" ? toggleValues[row.id] : undefined;
        const handleRowClick = row.kind === "toggle"
          ? () => setToggleValues(prev => ({ ...prev, [row.id]: !prev[row.id] }))
          : row.action;
        return (
          <button
            key={row.id || row.label}
            type="button"
            onClick={handleRowClick}
            style={{
              width: "100%", background: "none", border: "none", color: FC.text, cursor: handleRowClick ? "pointer" : "default",
              padding: "16px 18px", textAlign: "left", display: "flex", alignItems: row.kind === "toggle" ? "flex-start" : "center",
              justifyContent: "space-between", gap: 14, borderBottom: index < rows.length - 1 ? `0.5px solid ${FC.separator}` : "none",
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: FC.text, fontSize: 16, lineHeight: 1.25 }}>{row.label}</div>
              {row.subtitle && (
                <div style={{ color: FC.textSecondary, fontSize: 13, lineHeight: 1.35, marginTop: 4, maxWidth: row.kind === "toggle" ? 225 : "none" }}>
                  {row.subtitle}
                </div>
              )}
              {row.learnMore && (
                <div style={{ color: "#17B8FF", fontSize: 13, marginTop: 8 }}>Learn More</div>
              )}
            </div>
            {row.kind === "toggle" ? (
              <div style={{ paddingTop: row.subtitle ? 2 : 0 }}>{toggleSwitch(checked)}</div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                {row.value && <span style={{ color: FC.text, fontSize: 16 }}>{row.value}</span>}
                {row.arrow !== false && <span style={{ color: FC.textSecondary, fontSize: 18 }}>›</span>}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 30, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 20, background: "rgba(44,43,51,0.8)" }} />
      <div style={{ flex: 1, background: FC.bg, borderRadius: "14px 14px 0 0", overflowY: "auto", animation: animateIn ? "slideUp2 0.3s ease-out" : "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px 16px", position: "sticky", top: 0, background: FC.bg, zIndex: 2 }}>
          <div style={{ width: 60 }} />
          <span style={{ color: FC.text, fontSize: 17, fontWeight: 600 }}>Settings</span>
          <button onClick={onClose} style={{ background: "rgba(99,98,110,0.5)", border: "none", borderRadius: 14, padding: "6px 16px", color: FC.text, fontSize: 16, fontWeight: 500, cursor: "pointer" }}>Done</button>
        </div>
        <div style={{ padding: "0 16px", paddingBottom: 60 }}>
          <div style={{ background: FC.sheetCard, borderRadius: 12, padding: "14px 16px", marginBottom: 10, textAlign: "left" }}>
            <div style={{ color: FC.text, fontSize: 15, fontWeight: 500 }}>Set as Default Browser</div>
          </div>
          <div style={{ color: FC.textSecondary, fontSize: 13, lineHeight: 1.4, marginBottom: 24, paddingLeft: 4, textAlign: "left" }}>
            Set links from websites, emails, and Messages to open automatically in Firefox.
          </div>

          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, textAlign: "left" }}>Account</div>
          <div style={{ background: FC.sheetCard, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", padding: "14px 16px", borderBottom: `0.5px solid ${FC.separator}`, justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.textSecondary} strokeWidth="1.5"><circle cx="11" cy="11" r="9" /><circle cx="11" cy="8.5" r="3" /><path d="M5 18.5C6 15.5 8.5 14 11 14s5 1.5 6 4.5" /></svg>
                <span style={{ color: FC.text, fontSize: 15 }}>user@email.com</span>
              </div>
              <span style={{ color: FC.textSecondary, fontSize: 18 }}>›</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", padding: "14px 16px", gap: 12, textAlign: "left" }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={FC.textSecondary} strokeWidth="1.5"><path d="M21 11A10 10 0 1111 1" strokeLinecap="round" /><path d="M15 7l-4 4-2-2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", textAlign: "left" }}>
                <span style={{ color: FC.text, fontSize: 15, lineHeight: 1.2 }}>Sync Now</span>
                <div style={{ color: FC.textSecondary, fontSize: 12, marginTop: 6, lineHeight: 1.2 }}>2026-04-08 18:16:12</div>
              </div>
            </div>
          </div>

          {/* Kit Up - no fox icon here */}
          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, display: "flex", alignItems: "center", gap: 6, textAlign: "left" }}>
            Kit Up
            <span style={{ background: FC.accent, color: "white", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>New</span>
          </div>
          <button onClick={onKitUp} style={{
            background: FC.sheetCard, borderRadius: 12, padding: "14px 16px", width: "100%",
            border: `1px solid ${FC.accent}44`, cursor: "pointer", textAlign: "left",
            display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24,
            boxShadow: highlightKitUp ? TOUR_HIGHLIGHT_SHADOW : "none",
            backgroundImage: highlightKitUp ? `linear-gradient(0deg, ${TOUR_HIGHLIGHT_BG}, ${TOUR_HIGHLIGHT_BG})` : "none",
            borderColor: highlightKitUp ? TOUR_HIGHLIGHT_BORDER : `${FC.accent}44`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <KitFox size={36} />
              <div>
                <div style={{ color: FC.text, fontSize: 15, fontWeight: 500 }}>Meet Kit, your Firefox guide</div>
                <div style={{ color: FC.textSecondary, fontSize: 13, marginTop: 2 }}>Get set up and discover features</div>
              </div>
            </div>
            <span style={{ color: FC.textSecondary, fontSize: 18 }}>›</span>
          </button>

          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, textAlign: "left" }}>General</div>
          {renderRows(generalRows)}

          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, textAlign: "left" }}>Privacy</div>
          {renderRows(privacyRows)}

          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, textAlign: "left" }}>Support</div>
          {renderRows(supportRows)}

          <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", marginBottom: 8, paddingLeft: 4, textAlign: "left" }}>About</div>
          {renderRows(aboutRows)}
        </div>
      </div>
      <style>{`@keyframes slideUp2 { from{transform:translateY(100%);opacity:0.8} to{transform:translateY(0);opacity:1} }`}</style>
    </div>
  );
}

/* ===================== IMPORT ===================== */
function ImportScreen({ onBack, onChat, onImportComplete }) {
  const [importing, setImporting] = useState(false);
  const [done, setDone] = useState(false);
  const handleImport = () => {
    onImportComplete?.();
    setImporting(true);
    setTimeout(() => { setDone(true); setTimeout(() => onChat(), 1200); }, 2000);
  };
  const handleBack = (event) => {
    event.preventDefault();
    onBack();
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 40, background: FC.bg, display: "flex", flexDirection: "column" }}>
      <StatusBar />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px 14px" }}>
        <button
          type="button"
          onPointerDown={handleBack}
          style={{
            background: "none", border: "none", color: FC.accent, fontSize: 17, cursor: "pointer",
            padding: "8px 10px", margin: "-8px -10px", display: "flex", alignItems: "center", gap: 4,
            position: "relative", zIndex: 2, touchAction: "manipulation", WebkitTapHighlightColor: "transparent",
          }}
        >
          <span style={{ fontSize: 20 }}>‹</span> Settings
        </button>
        <span style={{ color: FC.text, fontSize: 17, fontWeight: 600 }}>Kit Up</span>
        <div style={{ width: 80 }} />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 32px", textAlign: "center", gap: 20, marginTop: -40 }}>
        <div><KitFox size={100} /></div>
        <div>
          <div style={{ color: FC.textSecondary, fontSize: 15, lineHeight: 1.5, marginBottom: 16 }}>
            Leave your old browser behind,{"\n"}not your passwords and bookmarks.
          </div>
          <div style={{ color: FC.text, fontSize: 22, fontWeight: 700, lineHeight: 1.35 }}>
            Import your browsing history, passwords, and bookmarks from your old browser
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", marginTop: 12 }}>
          <button onClick={handleImport} disabled={importing || done} style={{
            background: done ? FC.green : FC.accent, color: "white", border: "none", borderRadius: 12,
            padding: "16px 32px", fontSize: 18, fontWeight: 600, cursor: importing ? "wait" : "pointer",
            transition: "all 0.3s", opacity: importing ? 0.8 : 1, transform: done ? "scale(1.02)" : "scale(1)",
          }}>
            {done ? "✓ Imported!" : importing ? "Importing..." : "Import"}
          </button>
          {!importing && !done && (
            <button onClick={onChat} style={{ background: "none", border: "none", color: FC.textSecondary, fontSize: 15, cursor: "pointer", padding: "8px" }}>Not now</button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== WALLPAPER PICKER (Firefox-style grid) ===================== */
function WallpaperScreen({ onBack, onViewHome, wallpaper, onSetWallpaper }) {
  const [toast, setToast] = useState(false);

  const handleSelect = (id) => {
    onSetWallpaper(id);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, display: "flex", flexDirection: "column" }}>
      {/* Dark header area */}
      <div style={{ height: 20, background: "rgba(44,43,51,0.8)" }} />
      <div style={{ flex: 1, background: "#38373F", borderRadius: "14px 14px 0 0", display: "flex", flexDirection: "column" }}>
        {/* Back button */}
        <div style={{ padding: "16px 20px 10px" }}>
          <button onClick={onBack} style={{
            width: 44, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.1)",
            border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20"><path d="M13 4L7 10L13 16" stroke={FC.text} strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
          </button>
        </div>

        {/* Title */}
        <div style={{ padding: "4px 24px 18px" }}>
          <span style={{ color: FC.text, fontSize: 22, fontWeight: 600 }}>Classic Firefox</span>
        </div>

        {/* Grid of wallpaper thumbnails */}
        <div style={{ padding: "0 20px", flex: 1, overflowY: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {WALLPAPERS.map(wp => {
              const isActive = wallpaper === wp.id;
              return (
                <button key={wp.id} onClick={() => handleSelect(wp.id)} style={{
                  background: "none", border: "none", padding: 0, cursor: "pointer",
                }}>
                  <div style={{
                    width: "100%", aspectRatio: "1", background: wp.thumb, borderRadius: 12,
                    border: isActive ? `3px solid ${FC.cyan}` : "3px solid rgba(255,255,255,0.08)",
                    transition: "all 0.2s",
                  }} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Toast notification */}
        {toast && (
          <div style={{
            position: "absolute", bottom: 40, left: 16, right: 16,
            background: FC.cyan, borderRadius: 12, padding: "14px 16px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            animation: "fadeIn 0.3s ease-out",
          }}>
            <span style={{ color: "#1C1B22", fontSize: 16, fontWeight: 600 }}>Wallpaper Updated!</span>
            <button onClick={onViewHome} style={{
              background: "none", border: `1.5px solid #1C1B22`, borderRadius: 8,
              padding: "6px 16px", color: "#1C1B22", fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>View</button>
          </div>
        )}
      </div>
      <style>{`@keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }`}</style>
    </div>
  );
}

function TrackingProtectionScreen({ onBack }) {
  const [protectionLevel, setProtectionLevel] = useState("standard");

  const protectionOptions = [
    {
      id: "standard",
      title: "Standard (default)",
      description: "Allows some ad tracking so websites function properly.",
    },
    {
      id: "strict",
      title: "Strict",
      description: "Blocks more trackers, ads, and popups. Pages load faster, but some functionality may not work.",
    },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, background: "#2E2C39", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 20, background: "rgba(44,43,51,0.8)" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px 10px" }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            width: 50, height: 50, borderRadius: 25, background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer", flexShrink: 0,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <path d="M17.5 6L9.5 14L17.5 22" stroke={FC.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span style={{ color: FC.text, fontSize: 19, fontWeight: 700, letterSpacing: -0.2 }}>Tracking Protection</span>
      </div>

      <div style={{ padding: "20px 16px 24px", overflowY: "auto" }}>
        <div style={{ background: "#444150", borderRadius: 18, padding: "18px 18px 20px", marginBottom: 28 }}>
          <div style={{
            background: "#4A4657", borderRadius: 18, padding: "14px 16px", display: "flex",
            alignItems: "center", justifyContent: "space-between", gap: 14,
          }}>
            <span style={{ color: FC.text, fontSize: 16, lineHeight: 1.25 }}>Enhanced Tracking Protection</span>
            <div style={{
              width: 74, height: 34, borderRadius: 999, background: "linear-gradient(180deg, #27B4F6 0%, #109BEA 100%)",
              display: "flex", alignItems: "center", justifyContent: "flex-end", padding: 4, boxSizing: "border-box", flexShrink: 0,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 999, background: "#F7F7F8",
                boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
              }} />
            </div>
          </div>

          <div style={{ color: "#D4D2DD", fontSize: 15, lineHeight: 1.4, marginTop: 18, maxWidth: 290 }}>
            Reduces targeted ads and helps stop advertisers from tracking your browsing.
          </div>
          <button
            type="button"
            style={{
              background: "none", border: "none", color: "#17B8FF", fontSize: 16,
              padding: 0, marginTop: 18, cursor: "pointer",
            }}
          >
            Learn more
          </button>
        </div>

        <div style={{ color: "#B8B3C6", fontSize: 13, letterSpacing: 0.7, marginBottom: 12 }}>PROTECTION LEVEL</div>

        <div style={{ background: "#444150", borderRadius: 18, padding: "0 14px" }}>
          {protectionOptions.map((option, index) => {
            const selected = protectionLevel === option.id;
            return (
              <div key={option.id}>
                <button
                  type="button"
                  onClick={() => setProtectionLevel(option.id)}
                  style={{
                    width: "100%", background: "none", border: "none", padding: "16px 0", cursor: "pointer",
                    display: "flex", gap: 12, alignItems: "flex-start", textAlign: "left",
                  }}
                >
                  <div style={{ width: 22, display: "flex", justifyContent: "center", paddingTop: 4, flexShrink: 0 }}>
                    {selected ? (
                      <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
                        <path d="M4 11.5L8.4 16L18 5.5" stroke="#16B8FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <div style={{ width: 18, height: 18, borderRadius: 999, border: "1.5px solid rgba(255,255,255,0.22)" }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: FC.text, fontSize: 16, lineHeight: 1.2, fontWeight: selected ? 600 : 500 }}>{option.title}</div>
                    <div style={{ color: "#E3E1EA", fontSize: 14, lineHeight: 1.4, marginTop: 6, maxWidth: 235 }}>
                      {option.description}
                    </div>
                  </div>
                  <div style={{ width: 24, display: "flex", justifyContent: "center", paddingTop: 4, flexShrink: 0 }}>
                    <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="10.5" stroke="#16B8FF" strokeWidth="1.8" />
                      <path d="M14 12.2V17.8" stroke="#16B8FF" strokeWidth="1.9" strokeLinecap="round" />
                      <circle cx="14" cy="8.9" r="1.2" fill="#16B8FF" />
                    </svg>
                  </div>
                </button>
                {index < protectionOptions.length - 1 && (
                  <div style={{ height: 1, background: "rgba(255,255,255,0.14)", margin: "0 4px" }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ===================== CHAT ===================== */
function ChatScreen({ onBack, onWallpaper, onTrackingProtection }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [askedPrompts, setAskedPrompts] = useState([]);
  const chatEndRef = useRef(null);
  const handleBack = (event) => {
    event.preventDefault();
    onBack();
  };

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  const remainingPrompts = SUGGESTED_PROMPTS.filter(p => !askedPrompts.includes(p));

  const sendMessage = (text) => {
    setMessages(p => [...p, { role: "user", text }]);
    setAskedPrompts(p => [...p, text]);
    setIsTyping(true);
    const isWP = isWallpaperQuestion(text);
    const response = isWP ? "WALLPAPER_ACTION"
      : text === "How does Firefox protect me?" ? "TRACKING_PROTECTION_ACTION"
      : DEFAULT_RESPONSES[text] || "That's a great question! I can help you explore Firefox's features, privacy tools, syncing, customization, and more. Try asking me something specific, and I'll guide you through it.";
    setTimeout(() => {
      setIsTyping(false);
      if (response === "WALLPAPER_ACTION") {
        setMessages(p => [...p, { role: "assistant", text: "You can change your homepage wallpaper right from here! Tap the button below and I'll take you to the wallpaper picker.", action: "wallpaper" }]);
      } else if (response === "TRACKING_PROTECTION_ACTION") {
        setMessages(p => [...p, {
          role: "assistant",
          text: "Firefox uses **Enhanced Tracking Protection** to reduce targeted ads and block common trackers automatically. **Standard** keeps sites working smoothly for most people, while **Strict** blocks more trackers, ads, and popups for stronger privacy.",
          action: "trackingProtection",
        }]);
      } else {
        setMessages(p => [...p, { role: "assistant", text: response }]);
      }
    }, 1500);
  };

  const handleSend = () => { if (inputValue.trim()) { sendMessage(inputValue.trim()); setInputValue(""); } };

  const renderMd = (text) => text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} style={{ color: FC.text, fontWeight: 600 }}>{p.slice(2,-2)}</strong>
      : <span key={i}>{p}</span>
  );

  const SuggestedButtons = () => {
    if (remainingPrompts.length === 0) return null;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
        <div style={{ color: FC.textSecondary, fontSize: 13, fontWeight: 500, textTransform: "uppercase", paddingLeft: 4, letterSpacing: 0.5 }}>Suggested</div>
        {remainingPrompts.map((prompt, i) => (
          <button key={i} onClick={() => sendMessage(prompt)} style={{
            background: FC.sheetCard, border: `1px solid ${FC.cardBorder}`,
            borderRadius: 12, padding: "12px 16px", color: FC.text, fontSize: 15,
            textAlign: "left", cursor: "pointer", transition: "all 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = FC.inputBg; e.currentTarget.style.borderColor = FC.accent; }}
            onMouseLeave={e => { e.currentTarget.style.background = FC.sheetCard; e.currentTarget.style.borderColor = FC.cardBorder; }}
          >{prompt}</button>
        ))}
      </div>
    );
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 40, background: FC.bg, display: "flex", flexDirection: "column" }}>
      <StatusBar />
      {/* Header - no fox icon, just text */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "10px 20px 14px", borderBottom: `0.5px solid ${FC.separator}`,
      }}>
        <button
          type="button"
          onPointerDown={handleBack}
          style={{
            background: "none", border: "none", color: FC.accent,
            fontSize: 17, cursor: "pointer", padding: "8px 10px", margin: "-8px -10px",
            display: "flex", alignItems: "center", gap: 4, position: "relative", zIndex: 2,
            touchAction: "manipulation", WebkitTapHighlightColor: "transparent",
          }}
        ><span style={{ fontSize: 20 }}>‹</span> Settings</button>
        <span style={{ color: FC.text, fontSize: 17, fontWeight: 600 }}>Kit Up</span>
        <div style={{ width: 80 }} />
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Welcome - no fox */}
        {messages.length === 0 && (
          <div style={{ textAlign: "center", padding: "30px 0 10px" }}>
            <div style={{ color: FC.text, fontSize: 20, fontWeight: 600 }}>Hey! I'm Kit.</div>
            <div style={{ color: FC.textSecondary, fontSize: 14, marginTop: 6, lineHeight: 1.5 }}>
              Ask me anything about Firefox.{"\n"}I can help you discover features and get set up.
            </div>
          </div>
        )}

        {/* Initial suggested prompts (before any messages) */}
        {messages.length === 0 && <SuggestedButtons />}

        {/* Messages with suggested prompts after each assistant reply */}
        {messages.map((msg, i) => (
          <div key={i}>
            <div style={{
              display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              gap: 8, alignItems: "flex-end", animation: "fadeInMsg 0.3s ease-out",
            }}>
              {msg.role === "assistant" && <div style={{ flexShrink: 0, marginBottom: 2 }}><KitFox size={28} /></div>}
              <div style={{ maxWidth: "80%", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{
                  background: msg.role === "user" ? FC.accent : FC.sheetCard,
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  padding: "10px 16px", color: FC.text, fontSize: 15, lineHeight: 1.55, whiteSpace: "pre-wrap",
                  textAlign: msg.role === "assistant" ? "left" : "right",
                }}>{renderMd(msg.text)}</div>
                {msg.action === "wallpaper" && (
                  <button onClick={onWallpaper} style={{
                    background: `${FC.accent}22`, border: `1px solid ${FC.accent}66`,
                    borderRadius: 12, padding: "10px 16px", color: FC.accent, fontSize: 14, fontWeight: 600,
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "all 0.15s", alignSelf: "flex-start",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = `${FC.accent}33`}
                    onMouseLeave={e => e.currentTarget.style.background = `${FC.accent}22`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="1" width="14" height="14" rx="3" stroke={FC.accent} strokeWidth="1.5" />
                      <circle cx="5.5" cy="5.5" r="1.5" fill={FC.accent} />
                      <path d="M1 11L5 7L8 10L11 6L15 11" stroke={FC.accent} strokeWidth="1.3" strokeLinejoin="round" />
                    </svg>
                    Open Wallpaper Settings →
                  </button>
                )}
                {msg.action === "trackingProtection" && (
                  <button onClick={onTrackingProtection} style={{
                    background: `${FC.accent}22`, border: `1px solid ${FC.accent}66`,
                    borderRadius: 12, padding: "10px 16px", color: FC.accent, fontSize: 14, fontWeight: 600,
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "all 0.15s", alignSelf: "flex-start",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = `${FC.accent}33`}
                    onMouseLeave={e => e.currentTarget.style.background = `${FC.accent}22`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 1.8L13 3.9V7.6C13 10.2 11.2 12.6 8 14.2C4.8 12.6 3 10.2 3 7.6V3.9L8 1.8Z" stroke={FC.accent} strokeWidth="1.4" strokeLinejoin="round" />
                      <path d="M6 8.1L7.3 9.4L10.3 6.4" stroke={FC.accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Open Tracking Protection →
                  </button>
                )}
              </div>
            </div>
            {/* Show remaining suggested prompts after each assistant message */}
            {msg.role === "assistant" && i === messages.length - 1 && !isTyping && remainingPrompts.length > 0 && (
              <div style={{ marginTop: 16 }}><SuggestedButtons /></div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <div style={{ flexShrink: 0, marginBottom: 2 }}><KitFox size={28} /></div>
            <div style={{ background: FC.sheetCard, borderRadius: "18px 18px 18px 4px", padding: "14px 20px", display: "flex", gap: 5 }}>
              <span className="dot" style={{ animation: "dotPulse 1.4s ease-in-out infinite", animationDelay: "0s" }} />
              <span className="dot" style={{ animation: "dotPulse 1.4s ease-in-out infinite", animationDelay: "0.2s" }} />
              <span className="dot" style={{ animation: "dotPulse 1.4s ease-in-out infinite", animationDelay: "0.4s" }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div style={{ padding: "12px 16px 28px", borderTop: `0.5px solid ${FC.separator}`, background: FC.bg }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: FC.inputBg, borderRadius: 22, padding: "4px 6px 4px 8px" }}>
          <button
            type="button"
            aria-label="Voice input"
            style={{
              background: "rgba(255,255,255,0.06)", border: "none", width: 34, height: 34, borderRadius: 17,
              display: "flex", alignItems: "center", justifyContent: "center", color: FC.textSecondary,
              cursor: "pointer", flexShrink: 0,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M8 10.2a2.8 2.8 0 002.8-2.8V4.8A2.8 2.8 0 008 2a2.8 2.8 0 00-2.8 2.8v2.6A2.8 2.8 0 008 10.2Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12.2 7.6A4.2 4.2 0 013.8 7.6M8 10.2v3.3M5.9 13.5h4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <input value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder="Ask about Firefox..." style={{ flex: 1, background: "none", border: "none", outline: "none", color: FC.text, fontSize: 16, padding: "10px 0" }} />
          <button onClick={handleSend} style={{
            background: inputValue.trim() ? FC.accent : "transparent", border: "none", width: 34, height: 34, borderRadius: 17,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: inputValue.trim() ? "pointer" : "default", transition: "background 0.2s",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2.5 8L13.5 8M9 3.5L13.5 8L9 12.5" stroke={inputValue.trim() ? "white" : FC.textSecondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes dotPulse { 0%,80%,100%{opacity:0.3;transform:scale(0.8)} 40%{opacity:1;transform:scale(1)} }
        @keyframes fadeInMsg { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .dot { width:7px;height:7px;border-radius:50%;background:${FC.textSecondary};display:inline-block; }
      `}</style>
    </div>
  );
}

/* ===================== MAIN APP ===================== */
export default function KitUpPrototype() {
  const [tourStep, setTourStep] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsAnimateIn, setSettingsAnimateIn] = useState(true);
  const [importOpen, setImportOpen] = useState(false);
  const [hasImported, setHasImported] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [trackingProtectionOpen, setTrackingProtectionOpen] = useState(false);
  const [wallpaperOpen, setWallpaperOpen] = useState(false);
  const [wallpaper, setWallpaper] = useState("default");

  const restartPrototype = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
    setSettingsAnimateIn(true);
    setImportOpen(false);
    setHasImported(false);
    setChatOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
    setWallpaper("default");
    setTourStep("intro");
  };
  const goHome = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
    setImportOpen(false);
    setChatOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
  };
  const continueTour = () => {
    goHome();
    setTourStep("menu");
  };
  const skipTour = () => {
    goHome();
    setTourStep("done");
  };
  const openMenu = () => {
    setMenuOpen(true);
    if (tourStep === "menu") {
      setTourStep("settings");
    }
  };
  const goToSettings = () => {
    setMenuOpen(false);
    setImportOpen(false);
    setChatOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
    setSettingsAnimateIn(false);
    setSettingsOpen(true);
  };
  const openSettings = () => {
    setImportOpen(false);
    setChatOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
    setMenuOpen(false);
    setSettingsAnimateIn(true);
    setSettingsOpen(true);
    if (tourStep === "settings") {
      setTourStep("kit");
    }
  };
  const openImport = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
    setChatOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
    if (hasImported) {
      setImportOpen(false);
      setChatOpen(true);
    } else {
      setImportOpen(true);
    }
    if (tourStep === "kit") {
      setTourStep("done");
    }
  };
  const openChat = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
    setImportOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(false);
    setChatOpen(true);
  };
  const openTrackingProtection = () => {
    setTrackingProtectionOpen(true);
  };
  const openWallpaper = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
    setImportOpen(false);
    setTrackingProtectionOpen(false);
    setWallpaperOpen(true);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0C0C0E",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
    }}>
      <div style={{
        width: 390, height: 780, borderRadius: 44, border: "3px solid #3A3944",
        overflow: "hidden", position: "relative", background: FC.bg,
        boxShadow: "0 25px 80px rgba(0,0,0,0.6)",
      }}>
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 120, height: 32, background: "#000", borderRadius: 20, zIndex: 100 }} />
        <div style={{ height: "100%", overflowY: "auto", paddingTop: 4 }}>
          <HomeScreen onMenuOpen={openMenu} wallpaper={wallpaper} highlightMenuButton={tourStep === "menu"} />
        </div>
        {menuOpen && <MenuSheet onClose={() => setMenuOpen(false)} onSettings={openSettings} highlightSettingsButton={tourStep === "settings"} />}
        {settingsOpen && <SettingsScreen onClose={() => setSettingsOpen(false)} onKitUp={openImport} onShowTour={restartPrototype} highlightKitUp={tourStep === "kit"} animateIn={settingsAnimateIn} />}
        {importOpen && <ImportScreen onBack={goToSettings} onChat={openChat} onImportComplete={() => setHasImported(true)} />}
        {chatOpen && <ChatScreen onBack={goToSettings} onWallpaper={openWallpaper} onTrackingProtection={openTrackingProtection} />}
        {trackingProtectionOpen && <TrackingProtectionScreen onBack={() => setTrackingProtectionOpen(false)} />}
        {wallpaperOpen && <WallpaperScreen onBack={() => setWallpaperOpen(false)} onViewHome={goHome} wallpaper={wallpaper} onSetWallpaper={setWallpaper} />}
        {tourStep === "intro" && <IntroScreen onContinue={continueTour} onSkip={skipTour} />}
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 134, height: 5, background: "rgba(255,255,255,0.3)", borderRadius: 3, zIndex: 200 }} />
      </div>
    </div>
  );
}
