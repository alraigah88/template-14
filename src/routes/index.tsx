import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LaunchKit — We Launch Your Startup Where Customers Find It" },
      {
        name: "description",
        content:
          "Get traffic, backlinks, reviews, and your first customers through one coordinated launch campaign.",
      },
      {
        property: "og:title",
        content: "LaunchKit — We Launch Your Startup Where Customers Find It",
      },
      {
        property: "og:description",
        content:
          "Get traffic, backlinks, reviews, and your first customers through one coordinated launch campaign.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

const pageCss = `
  .lk * { box-sizing: border-box; }
  .lk { font-family: 'Hanken Grotesk', system-ui, sans-serif; -webkit-font-smoothing: antialiased; color: #14130f; background: #ffffff; }
  .lk ::selection { background: #ff5a1f; color: #fff; }
  html { scroll-behavior: smooth; }
  @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .3; } }
  @keyframes floaty { 0%,100% { transform: rotateX(34deg) rotateZ(-19deg) translateY(0); } 50% { transform: rotateX(34deg) rotateZ(-19deg) translateY(-14px); } }
  @keyframes revealUp { from { transform: translateY(22px); } to { transform: none; } }
  .lk .reveal { animation: revealUp .7s cubic-bezier(.16,.84,.44,1) both; }
  .lk .lift { transition: transform .35s cubic-bezier(.16,.84,.44,1), box-shadow .35s cubic-bezier(.16,.84,.44,1); }
  .lk .lift:hover { transform: translateY(-6px); box-shadow: 0 24px 40px -24px rgba(20,19,15,.28); }
  .lk .navlink { position: relative; transition: color .2s; }
  .lk .navlink:hover { color: #14130f; }
  .lk .nav-burger { display: none; background: none; border: none; cursor: pointer; padding: 6px; flex: none; }
  .lk .nav-burger span { display: block; width: 20px; height: 2px; background: #14130f; border-radius: 2px; margin: 4px 0; transition: transform .3s, opacity .3s; }
  @media (max-width: 880px) {
    .lk .nav-burger { display: block; }
    .lk .nav-shell { display: none !important; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column !important; align-items: stretch !important; gap: 18px !important; background: #fff; padding: 22px clamp(18px,4vw,32px) 28px; border-bottom: 1px solid #ededea; box-shadow: 0 24px 36px -24px rgba(0,0,0,.25); }
    .lk .nav-shell.open { display: flex !important; }
    .lk .nav-shell nav { flex-direction: column !important; align-items: flex-start !important; gap: 18px !important; width: 100%; }
    .lk .nav-shell > div { width: 100%; justify-content: flex-start !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .lk .reveal { opacity: 1; transform: none; animation: none; }
    html { scroll-behavior: auto; }
  }
`;

function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

const checkIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path
      d="M4 12l5 5L20 6"
      stroke="#14130f"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function PricingCard({
  tier,
  price,
  features,
  highlight,
}: {
  tier: string;
  price: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className="reveal lift"
      style={{
        border: "1px solid #ededea",
        borderRadius: 16,
        padding: 26,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ fontSize: 13, color: "#85827b", marginBottom: 6 }}>{tier}</div>
      <div style={{ marginBottom: 22 }}>
        <span style={{ fontSize: 30, fontWeight: 700 }}>{price}</span>
        <span style={{ fontSize: 13, color: "#9a978f" }}>/mo</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          borderTop: "1px solid #f0efec",
          paddingTop: 18,
          marginBottom: 22,
        }}
      >
        {features.map((f) => (
          <div
            key={f}
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              fontSize: 13.5,
              color: "#3a3833",
            }}
          >
            {checkIcon}
            {f}
          </div>
        ))}
      </div>
      <a
        href="#"
        style={{
          marginTop: "auto",
          textAlign: "center",
          background: highlight ? "#14130f" : "#f4f3f0",
          border: highlight ? "none" : "1px solid #e4e3df",
          color: highlight ? "#fff" : "#14130f",
          fontSize: 14,
          fontWeight: 500,
          padding: 11,
          borderRadius: 10,
          textDecoration: "none",
        }}
      >
        Buy Now →
      </a>
    </div>
  );
}

function FaqCard({
  q,
  a,
  dark,
}: {
  q: string;
  a: string;
  dark?: boolean;
}) {
  const style: CSSProperties = dark
    ? { background: "#14130f", borderRadius: 14, padding: 22 }
    : { padding: "22px 4px" };
  const bubbleBg = dark ? "#2a2925" : "#14130f";
  return (
    <div style={style}>
      <span
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: bubbleBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 12,
          marginBottom: 14,
        }}
      >
        ?
      </span>
      <h4
        style={{
          fontSize: 15,
          fontWeight: 600,
          color: dark ? "#fff" : undefined,
          margin: "0 0 10px",
        }}
      >
        {q}
      </h4>
      <p
        style={{
          fontSize: 13,
          color: dark ? "#9b9890" : "#85827b",
          lineHeight: 1.55,
          margin: 0,
        }}
      >
        {a}
      </p>
    </div>
  );
}

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState<number>(0);

  const accordion = [
    {
      title: "Build Your Foundation",
      body: "Access proven templates, assets, and frameworks designed specifically for founders.",
    },
    {
      title: "Launch With Confidence",
      body: "Distribute across launch platforms, communities, and channels from one workspace.",
    },
    {
      title: "Scale What Works",
      body: "Double down on the channels driving customers with reporting and growth playbooks.",
    },
  ];

  const go = (id: string) => () => {
    scrollToId(id);
    setMenuOpen(false);
  };

  const burgerTop: CSSProperties = menuOpen
    ? { transform: "translateY(6px) rotate(45deg)" }
    : {};
  const burgerMid: CSSProperties = menuOpen ? { opacity: 0 } : {};
  const burgerBot: CSSProperties = menuOpen
    ? { transform: "translateY(-6px) rotate(-45deg)" }
    : {};

  return (
    <div className="lk">
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <div style={{ width: "100%", overflowX: "hidden", background: "#ffffff" }}>
        {/* NAV */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            background: "rgba(255,255,255,.86)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid #ededea",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "14px clamp(18px,4vw,32px)",
              display: "flex",
              alignItems: "center",
              gap: "clamp(16px,3vw,40px)",
              position: "relative",
            }}
          >
            <a
              onClick={go("top")}
              style={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                flex: "none",
                cursor: "pointer",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 3 L21 21 M21 3 L3 21"
                  stroke="#14130f"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
            </a>
            <button
              className="nav-burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              style={{ marginLeft: "auto" }}
            >
              <span style={burgerTop} />
              <span style={burgerMid} />
              <span style={burgerBot} />
            </button>
            <div
              className={`nav-shell${menuOpen ? " open" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(16px,3vw,40px)",
                flex: 1,
              }}
            >
              <nav
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "clamp(12px,2vw,26px)",
                  flexWrap: "wrap",
                  flex: 1,
                }}
              >
                {[
                  { label: "Product", to: "features", caret: true },
                  { label: "Solutions", to: "features", caret: true },
                  { label: "Resources", to: "faq", caret: true },
                  { label: "Pricing", to: "pricing" },
                  { label: "About", to: "faq" },
                ].map((it) => (
                  <span
                    key={it.label}
                    className="navlink"
                    onClick={go(it.to)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 14.5,
                      color: "#3a3833",
                      cursor: "pointer",
                    }}
                  >
                    {it.label}
                    {it.caret && (
                      <span style={{ fontSize: 9, color: "#9a978f" }}>▾</span>
                    )}
                  </span>
                ))}
              </nav>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  flex: "none",
                }}
              >
                <span
                  className="navlink"
                  onClick={go("top")}
                  style={{ fontSize: 14.5, color: "#3a3833", cursor: "pointer" }}
                >
                  Log In
                </span>
                <a
                  onClick={go("pricing")}
                  style={{
                    background: "#14130f",
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 500,
                    padding: "9px 17px",
                    borderRadius: 9,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section
          id="top"
          style={{
            textAlign: "center",
            padding: "clamp(48px,7vw,84px) clamp(18px,4vw,32px) 0",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 26,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#ff5a1f",
                animation: "pulseDot 2.4s infinite",
              }}
            />
            <span
              style={{
                fontSize: 11.5,
                letterSpacing: ".13em",
                fontWeight: 600,
                color: "#8a8780",
                textTransform: "uppercase",
              }}
            >
              For Founders Building Serious Companies
            </span>
          </div>
          <h1
            className="reveal"
            style={{
              animationDelay: ".08s",
              fontSize: "clamp(34px,6vw,62px)",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-.025em",
              margin: "0 auto",
              maxWidth: 760,
            }}
          >
            We Launch Your Startup{" "}
            <span style={{ color: "#b7b4ac" }}>Where Customers Find It.</span>
          </h1>
          <p
            className="reveal"
            style={{
              animationDelay: ".16s",
              fontSize: "clamp(15px,1.6vw,17px)",
              color: "#85827b",
              maxWidth: 480,
              margin: "22px auto 0",
              lineHeight: 1.5,
            }}
          >
            Get traffic, backlinks, reviews, and your first customers through one
            coordinated launch campaign.
          </p>
          <div
            className="reveal"
            style={{
              animationDelay: ".24s",
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 30,
            }}
          >
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#14130f",
                color: "#fff",
                fontSize: 14.5,
                fontWeight: 500,
                padding: "13px 22px",
                borderRadius: 10,
                textDecoration: "none",
              }}
            >
              Launch My Startup <span>→</span>
            </a>
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#f1f0ed",
                color: "#14130f",
                fontSize: 14.5,
                fontWeight: 500,
                padding: "13px 22px",
                borderRadius: 10,
                textDecoration: "none",
                border: "1px solid #e4e3df",
              }}
            >
              See What's Included
            </a>
          </div>

          {/* tilted dashboard mock */}
          <div
            className="reveal"
            style={{
              animationDelay: ".32s",
              maxWidth: 1080,
              margin: "clamp(40px,6vw,72px) auto 0",
              perspective: "2200px",
              paddingBottom: "clamp(20px,4vw,40px)",
            }}
          >
            <div
              style={{
                transform: "rotateX(34deg) rotateZ(-19deg)",
                transformOrigin: "center top",
                boxShadow: "0 60px 90px -40px rgba(20,19,15,.28)",
                borderRadius: 14,
                animation: "floaty 7s ease-in-out infinite",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #e7e6e2",
                  borderRadius: 14,
                  overflow: "hidden",
                  textAlign: "left",
                }}
              >
                {/* browser chrome */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "11px 16px",
                    borderBottom: "1px solid #efeeea",
                  }}
                >
                  <div style={{ display: "flex", gap: 6 }}>
                    <span style={dot} />
                    <span style={dot} />
                    <span style={dot} />
                  </div>
                  <div
                    style={{
                      flex: 1,
                      maxWidth: 420,
                      margin: "0 auto",
                      background: "#f4f3f0",
                      borderRadius: 7,
                      height: 26,
                      display: "flex",
                      alignItems: "center",
                      padding: "0 12px",
                      color: "#aaa7a0",
                      fontSize: 11,
                    }}
                  >
                    ⌕ &nbsp;Search...
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 11,
                      color: "#9a978f",
                    }}
                  >
                    ⟳ &nbsp; ◷ &nbsp;
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: "#e0dfdb",
                      }}
                    />{" "}
                    Max Verstappen ▾
                  </div>
                </div>
                <div style={{ display: "flex", minHeight: 340 }}>
                  {/* sidebar */}
                  <aside
                    style={{
                      width: 172,
                      flex: "none",
                      borderRight: "1px solid #efeeea",
                      padding: "14px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        paddingBottom: 6,
                      }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M3 3 L21 21 M21 3 L3 21"
                          stroke="#14130f"
                          strokeWidth="3.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: ".02em",
                        }}
                      >
                        LAUNCHKIT
                      </span>
                    </div>
                    <div
                      style={{
                        background: "#f4f3f0",
                        borderRadius: 6,
                        height: 24,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 9px",
                        color: "#aaa7a0",
                        fontSize: 10.5,
                      }}
                    >
                      ⌕ Search
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        letterSpacing: ".12em",
                        color: "#bcb9b1",
                        textTransform: "uppercase",
                        marginTop: 4,
                      }}
                    >
                      Main Menu
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 9,
                      }}
                    >
                      {[
                        "◎ Mission Overview",
                        "⬚ Launch Surface",
                        "◈ Visibility Engine",
                        "⇲ Source Network",
                        "◷ Review Engine",
                      ].map((t) => (
                        <span key={t} style={{ fontSize: 11.5, color: "#3a3833" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        flexDirection: "column",
                        gap: 9,
                      }}
                    >
                      {[80, 60, 72].map((w) => (
                        <span
                          key={w}
                          style={{
                            height: 8,
                            width: `${w}%`,
                            background: "#f0efeb",
                            borderRadius: 3,
                          }}
                        />
                      ))}
                    </div>
                  </aside>
                  {/* center */}
                  <div style={{ flex: 1, padding: "16px 18px", position: "relative" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ fontSize: 11, color: "#2f9e57" }}>
                        ● Market online
                      </span>
                      <span
                        style={{
                          marginLeft: "auto",
                          fontSize: 10,
                          color: "#9a978f",
                          border: "1px solid #e7e6e2",
                          borderRadius: 5,
                          padding: "3px 8px",
                        }}
                      >
                        3D VIEW ▾
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        letterSpacing: ".12em",
                        color: "#bcb9b1",
                        textTransform: "uppercase",
                      }}
                    >
                      Live Surface Map
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        letterSpacing: "-.02em",
                        maxWidth: 240,
                        margin: "4px 0 6px",
                        lineHeight: 1.15,
                      }}
                    >
                      We Launch Your Startup Where Customers Find It.
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: "#9a978f",
                        maxWidth: 230,
                        lineHeight: 1.4,
                      }}
                    >
                      Get traffic, backlinks, reviews — and your first customers
                      through one coordinated launch campaign.
                    </div>
                    <div style={{ position: "relative", height: 170, marginTop: 6 }}>
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "radial-gradient(ellipse 60% 50% at 50% 60%, #d8d7d2 0%, #ebeae6 45%, transparent 72%)",
                          borderRadius: "50%",
                          filter: "blur(1px)",
                        }}
                      />
                      {[
                        { l: "42%", t: "42%", c: "#ff7a3c", s: 9, sh: ".18" },
                        { l: "58%", t: "52%", c: "#36b06a", s: 9, sh: ".18" },
                        { l: "33%", t: "60%", c: "#36b06a", s: 8, sh: ".16" },
                        { l: "66%", t: "38%", c: "#ff7a3c", s: 8, sh: ".16" },
                      ].map((p, i) => (
                        <div
                          key={i}
                          style={{
                            position: "absolute",
                            left: p.l,
                            top: p.t,
                            width: p.s,
                            height: p.s,
                            borderRadius: "50%",
                            background: p.c,
                            boxShadow: `0 0 0 4px ${
                              p.c === "#ff7a3c"
                                ? `rgba(255,122,60,${p.sh})`
                                : `rgba(54,176,106,${p.sh})`
                            }`,
                          }}
                        />
                      ))}
                      <div style={pin("48%", "30%")}>Launch Peak</div>
                      <div style={pin("24%", "46%")}>Source</div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginTop: 4,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 9,
                          letterSpacing: ".1em",
                          color: "#bcb9b1",
                          textTransform: "uppercase",
                        }}
                      >
                        Launch Progress
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 700 }}>82%</span>
                      <div
                        style={{
                          flex: 1,
                          maxWidth: 140,
                          height: 5,
                          background: "#efeeea",
                          borderRadius: 3,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: "82%",
                            height: "100%",
                            background: "#36b06a",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* right stats */}
                  <aside
                    style={{
                      width: 158,
                      flex: "none",
                      borderLeft: "1px solid #efeeea",
                      padding: "14px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={statLabel}>Company Status</span>
                      <span
                        style={{
                          fontSize: 8,
                          color: "#36b06a",
                          border: "1px solid #cdedd9",
                          borderRadius: 4,
                          padding: "1px 5px",
                        }}
                      >
                        LIVE
                      </span>
                    </div>
                    {[
                      ["Surface Coverage", "82%"],
                      ["Launch Velocity", "+17%"],
                      ["Authority Score", "75/100"],
                      ["Customer Signals", "428"],
                    ].map(([l, v]) => (
                      <div key={l}>
                        <div style={statLabel}>{l}</div>
                        <div style={{ fontSize: 17, fontWeight: 700 }}>{v}</div>
                      </div>
                    ))}
                    <svg
                      viewBox="0 0 120 34"
                      style={{ width: "100%", height: 30 }}
                      preserveAspectRatio="none"
                    >
                      <polyline
                        points="0,28 18,22 36,25 54,14 72,17 90,8 108,11 120,4"
                        fill="none"
                        stroke="#36b06a"
                        strokeWidth="2"
                      />
                    </svg>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED BY */}
        <section style={{ padding: "clamp(8px,3vw,28px) clamp(18px,4vw,32px) 0" }}>
          <p
            style={{
              textAlign: "center",
              fontSize: "clamp(16px,2vw,20px)",
              fontWeight: 500,
              color: "#1d1c18",
            }}
          >
            Trusted by Leading Companies
          </p>
          <div
            className="reveal"
            style={{
              maxWidth: 1080,
              margin: "28px auto 0",
              borderTop: "1px solid #ededea",
              borderBottom: "1px solid #ededea",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
            }}
          >
            <div style={logoCell}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1d1c18">
                <path d="M4 3h12l4 4v14H4z" opacity=".15" />
                <path
                  d="M5 5l9 1v12l-9-1z"
                  fill="none"
                  stroke="#1d1c18"
                  strokeWidth="1.4"
                />
                <path d="M8 8l4 6V9" stroke="#1d1c18" strokeWidth="1.4" fill="none" />
              </svg>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Notion</span>
            </div>
            <div style={{ ...logoCell, justifyContent: "center" }}>
              <span style={{ fontSize: 22 }}>🜲</span>
            </div>
            <div
              style={{
                ...logoCell,
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: 15,
                color: "#1d1c18",
              }}
            >
              Cascades
            </div>
            <div style={{ ...logoCell, fontSize: 16, color: "#1d1c18" }}>
              <span style={{ fontWeight: 700 }}>Angel</span>
              <span style={{ fontWeight: 300 }}>care</span>
            </div>
            <div
              style={{
                ...logoCell,
                lineHeight: 0.95,
                textAlign: "center",
                color: "#1d1c18",
                borderRight: "none",
              }}
            >
              <div>
                <div style={{ fontSize: 8, letterSpacing: ".1em" }}>RÉSEAU</div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 18,
                    borderBottom: "2px solid #1d1c18",
                  }}
                >
                  FIX
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "clamp(48px,7vw,90px) clamp(18px,4vw,32px)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "clamp(30px,5vw,64px)",
              alignItems: "start",
            }}
          >
            <div className="reveal">
              <h2
                style={{
                  fontSize: "clamp(26px,3.4vw,34px)",
                  fontWeight: 700,
                  letterSpacing: "-.02em",
                  margin: 0,
                }}
              >
                How it works.
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: "#85827b",
                  lineHeight: 1.55,
                  maxWidth: 340,
                  margin: "16px 0 30px",
                }}
              >
                Everything you need to go from idea to launch in one streamlined
                system. No scattered tools, no guesswork, just a proven path to
                building and growing faster.
              </p>

              {accordion.map((item, i) => {
                const isOpen = openAcc === i;
                const isLast = i === accordion.length - 1;
                return (
                  <div
                    key={item.title}
                    onClick={() => setOpenAcc(isOpen ? -1 : i)}
                    style={{
                      borderTop: "1px solid #ededea",
                      borderBottom: isLast ? "1px solid #ededea" : undefined,
                      padding: "18px 2px",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 11,
                      }}
                    >
                      {i === 0 ? (
                        <span
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            background: "#2563eb",
                            flex: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: "#fff",
                            }}
                          />
                        </span>
                      ) : (
                        <span
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            border: "1px solid #d9d7d1",
                            flex: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 10,
                            color: "#85827b",
                          }}
                        >
                          {i + 1}
                        </span>
                      )}
                      <span style={{ fontSize: 15, fontWeight: 600 }}>
                        {item.title}
                      </span>
                    </div>
                    {isOpen && (
                      <p
                        style={{
                          fontSize: 13.5,
                          color: "#85827b",
                          lineHeight: 1.55,
                          margin: "11px 0 0 29px",
                        }}
                      >
                        {item.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* isometric illustration */}
            <div
              className="reveal"
              style={{
                animationDelay: ".12s",
                background: "linear-gradient(180deg,#fbfbfa,#f6f5f2)",
                border: "1px solid #eeede9",
                borderRadius: 14,
                minHeight: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 30,
                backgroundImage:
                  "linear-gradient(#efeeea 1px,transparent 1px),linear-gradient(90deg,#efeeea 1px,transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 14,
                  transform: "rotate(-2deg)",
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    border: "1.5px solid #1d1c18",
                    borderRadius: 8,
                    width: 170,
                    height: 118,
                    boxShadow: "8px 8px 0 #e9e8e4",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 4,
                      padding: "7px 9px",
                      borderBottom: "1.5px solid #1d1c18",
                    }}
                  >
                    {[0, 1, 2].map((k) => (
                      <span
                        key={k}
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#1d1c18",
                        }}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      padding: 12,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {[0, 1].map((k) => (
                      <div
                        key={k}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            border: "1.5px solid #1d1c18",
                          }}
                        />
                        <span
                          style={{
                            flex: 1,
                            height: 5,
                            background: "#e6e5e1",
                            borderRadius: 3,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      background: "#fff",
                      border: "1.5px solid #1d1c18",
                      borderRadius: 8,
                      width: 90,
                      height: 62,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        width: 0,
                        height: 0,
                        borderLeft: "13px solid #1d1c18",
                        borderTop: "9px solid transparent",
                        borderBottom: "9px solid transparent",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      background: "#fff",
                      border: "1.5px solid #1d1c18",
                      borderRadius: 5,
                      width: 70,
                      height: 46,
                      transform: "rotate(-8deg)",
                    }}
                  />
                </div>
                <div
                  style={{
                    background: "#fff",
                    border: "1.5px solid #1d1c18",
                    borderRadius: 5,
                    width: 22,
                    height: 54,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section
          id="features"
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding:
              "clamp(20px,3vw,40px) clamp(18px,4vw,32px) clamp(48px,7vw,80px)",
            textAlign: "center",
          }}
        >
          <SectionEyebrow />
          <h2 style={sectionH2}>
            Everything you need to{" "}
            <span style={{ color: "#b7b4ac" }}>turn momentum into growth.</span>
          </h2>
          <p style={sectionP}>
            Get traffic, backlinks, reviews, and your first customers through one
            coordinated launch campaign.
          </p>
          <a href="#" style={pillCta}>
            View all Features <span>→</span>
          </a>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 24,
              marginTop: 48,
              textAlign: "left",
            }}
          >
            <div
              className="reveal lift"
              style={{
                border: "1px solid #ededea",
                borderRadius: 16,
                padding: 28,
                minHeight: 300,
                overflow: "hidden",
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 8px" }}>
                Launch Distribution Engine
              </h3>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#85827b",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Launch once, Discovered Everywhere
              </p>
              <div
                style={{
                  position: "relative",
                  height: 180,
                  marginTop: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 160,
                    height: 160,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, #f4f3f0, transparent 70%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    border: "1px dashed #dddcd7",
                  }}
                />
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: "50%",
                    background: "#14130f",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                  }}
                >
                  ✉
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: "22%",
                    top: "18%",
                    width: 26,
                    height: 26,
                    borderRadius: 7,
                    background: "#0a66c2",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  in
                </div>
                <div
                  style={{
                    position: "absolute",
                    right: "22%",
                    bottom: "14%",
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    background: "#fff",
                    border: "1px solid #ececec",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  G
                </div>
              </div>
            </div>
            <div
              className="reveal lift"
              style={{
                border: "1px solid #ededea",
                borderRadius: 16,
                padding: 28,
                minHeight: 300,
                overflow: "hidden",
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 8px" }}>
                Launch Timeline at a Glance
              </h3>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#85827b",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                See exactly what's completed, what's next, and what's blocking your
                launch.
              </p>
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {[
                  { done: true, w: 140 },
                  { done: false, w: 170 },
                  { done: false, w: 110 },
                ].map((row, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#f7f6f3",
                      border: "1px solid #eeede9",
                      borderRadius: 10,
                      height: 46,
                      display: "flex",
                      alignItems: "center",
                      padding: "0 14px",
                      gap: 10,
                    }}
                  >
                    <span
                      style={
                        row.done
                          ? {
                              width: 14,
                              height: 14,
                              borderRadius: "50%",
                              background: "#36b06a",
                            }
                          : {
                              width: 14,
                              height: 14,
                              borderRadius: "50%",
                              border: "2px solid #d9d7d1",
                            }
                      }
                    />
                    <span
                      style={{
                        flex: 1,
                        height: 6,
                        background: "#e6e5e1",
                        borderRadius: 3,
                        maxWidth: row.w,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SUPPORT */}
        <section
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "clamp(20px,3vw,40px) clamp(18px,4vw,32px)",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "clamp(22px,2.8vw,28px)", fontWeight: 600, margin: 0 }}>
            Support That Never Sleeps
          </h2>
          <p
            style={{
              fontSize: 13.5,
              color: "#85827b",
              maxWidth: 360,
              margin: "12px auto 0",
              lineHeight: 1.5,
            }}
          >
            Questions, issues, or guidance—get answers whenever they matter most.
          </p>
          <div
            className="reveal"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(8px,2vw,18px)",
              flexWrap: "wrap",
              marginTop: 40,
            }}
          >
            <div style={{ display: "flex", gap: "clamp(6px,1.4vw,14px)" }}>
              <span style={iconCircle}>💬</span>
              <span style={iconCircle}>📞</span>
              <span style={iconCircle}>✉</span>
            </div>
            <div style={dashLine} />
            <div
              style={{
                width: 96,
                height: 72,
                borderRadius: 12,
                background: "#f4f3f0",
                border: "1px solid #e7e6e2",
                display: "flex",
                flexDirection: "column",
                gap: 5,
                padding: 13,
                boxShadow: "0 10px 24px -12px rgba(0,0,0,.18)",
              }}
            >
              <span
                style={{ height: 5, width: "60%", background: "#d6d5d0", borderRadius: 3 }}
              />
              <span
                style={{ height: 5, width: "90%", background: "#e2e1dc", borderRadius: 3 }}
              />
              <span
                style={{ height: 5, width: "75%", background: "#e2e1dc", borderRadius: 3 }}
              />
            </div>
            <div style={dashLine} />
            <div style={{ display: "flex", gap: "clamp(6px,1.4vw,14px)" }}>
              <span style={iconCircle}>✉</span>
              <span style={iconCircle}>📞</span>
              <span style={iconCircle}>💬</span>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section
          id="pricing"
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding:
              "clamp(48px,7vw,90px) clamp(18px,4vw,32px) clamp(40px,6vw,70px)",
            textAlign: "center",
          }}
        >
          <SectionEyebrow />
          <h2 style={sectionH2}>
            Everything you need to{" "}
            <span style={{ color: "#b7b4ac" }}>turn momentum into growth.</span>
          </h2>
          <p style={sectionP}>
            Get traffic, backlinks, reviews, and your first customers through one
            coordinated launch campaign.
          </p>
          <a href="#" style={pillCta}>
            View all Features <span>→</span>
          </a>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 22,
              marginTop: 46,
              textAlign: "left",
            }}
          >
            <PricingCard
              tier="Starter"
              price="$29"
              features={[
                "Launch checklist & planning workspace",
                "AI-generated launch content",
                "Product Hunt launch toolkit",
                "Access to launch templates",
                "Basic analytics & tracking",
              ]}
            />
            <PricingCard
              tier="Growth"
              price="$79"
              highlight
              features={[
                "Everything in Starter",
                "Multi-channel distribution engine",
                "AI growth recommendations",
                "Customer acquisition tracking",
                "Priority launch support",
              ]}
            />
            <PricingCard
              tier="Scale"
              price="$199"
              features={[
                "Everything in Growth",
                "Team collaboration & permissions",
                "Multiple product workspaces",
                "Advanced reporting",
                "Custom launch playbooks",
              ]}
            />
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding:
              "clamp(30px,5vw,60px) clamp(18px,4vw,32px) clamp(48px,7vw,80px)",
            textAlign: "center",
          }}
        >
          <SectionEyebrow />
          <h2 style={sectionH2}>
            Built for founders.{" "}
            <span style={{ color: "#b7b4ac" }}>Backed by answers.</span>
          </h2>
          <p style={{ ...sectionP, maxWidth: 380 }}>
            Learn how the platform helps you launch, get discovered, and grow.
          </p>
          <a href="#" style={pillCta}>
            View all Question <span>→</span>
          </a>

          <div
            className="reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "clamp(20px,3vw,36px)",
              marginTop: 52,
              textAlign: "left",
            }}
          >
            <FaqCard
              dark
              q="How does the platform help me launch my startup?"
              a="We help founders plan, distribute, and promote their products across launch platforms, communities, newsletters, and social channels—all from one workspace."
            />
            <FaqCard
              q="Which launch platforms are supported?"
              a="You can launch across Product Hunt, Indie Hackers, Hacker News, Reddit, BetaList, X, LinkedIn, and other founder-focused communities."
            />
            <FaqCard
              q="Can I use the platform before my product is ready?"
              a="Yes. Many founders use the platform to validate ideas, prepare launch assets, build distribution plans, and create content before launch day."
            />
            <FaqCard
              q="Does the platform generate launch content?"
              a="Yes. Our AI tools help create Product Hunt descriptions, launch announcements, social posts, founder stories, and marketing content in minutes."
            />
            <FaqCard
              q="How does the distribution engine work?"
              a="Create your launch campaign once and distribute it across multiple channels, communities, and audiences without managing each platform manually."
            />
            <FaqCard
              q="Can I track where customers come from?"
              a="Yes. Track acquisition sources, signups, traffic, and customer activity to understand which channels drive the best results."
            />
            <FaqCard
              q="Is this only for Product Hunt launches?"
              a="No. Product Hunt is just one channel. The platform is designed to help founders build visibility and acquire customers across multiple launch and growth channels."
            />
            <FaqCard
              q="Can I collaborate with my team?"
              a="Yes. Growth and Scale plans include team collaboration, shared workspaces, permissions, and launch planning tools."
            />
            <FaqCard
              q="What happens after my launch?"
              a="The platform continues helping you with distribution, content creation, customer acquisition, growth analytics, and launch optimization so momentum doesn't stop after launch day."
            />
          </div>
        </section>

        {/* CTA BAND */}
        <section
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "0 clamp(18px,4vw,32px) clamp(48px,7vw,80px)",
          }}
        >
          <div
            className="reveal"
            style={{
              background: "linear-gradient(180deg,#f4f3f0,#eceae6)",
              borderRadius: 20,
              padding: "clamp(28px,4vw,48px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 30,
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            <div>
              <SectionEyebrow noMarginTop />
              <h2
                style={{
                  fontSize: "clamp(26px,3.4vw,38px)",
                  fontWeight: 700,
                  letterSpacing: "-.025em",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Built for founders.{" "}
                <span style={{ color: "#b7b4ac" }}>Backed by answers.</span>
              </h2>
              <p
                style={{
                  fontSize: 14.5,
                  color: "#85827b",
                  margin: "16px 0 24px",
                  maxWidth: 320,
                  lineHeight: 1.5,
                }}
              >
                Learn how the platform helps you launch, get discovered, and grow.
              </p>
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#14130f",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 500,
                  padding: "12px 22px",
                  borderRadius: 30,
                  textDecoration: "none",
                }}
              >
                Launch My Startup <span>→</span>
              </a>
            </div>
            <div style={{ perspective: "1600px" }}>
              <div
                style={{
                  transform: "rotateY(-16deg) rotateX(6deg)",
                  transformOrigin: "center",
                  background: "#fff",
                  border: "1px solid #e7e6e2",
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 40px 70px -30px rgba(20,19,15,.3)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 5,
                    padding: "9px 12px",
                    borderBottom: "1px solid #efeeea",
                  }}
                >
                  {[0, 1, 2].map((k) => (
                    <span
                      key={k}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#e6e5e1",
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: "flex", minHeight: 180 }}>
                  <div
                    style={{
                      width: 88,
                      borderRight: "1px solid #efeeea",
                      padding: 10,
                      display: "flex",
                      flexDirection: "column",
                      gap: 7,
                    }}
                  >
                    <span style={{ fontSize: 9, fontWeight: 700 }}>⨯ LAUNCHKIT</span>
                    {[100, 70, 85, 60].map((w) => (
                      <span
                        key={w}
                        style={{
                          height: 6,
                          width: `${w}%`,
                          background: "#f0efeb",
                          borderRadius: 3,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ flex: 1, padding: 12, position: "relative" }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        maxWidth: 150,
                        lineHeight: 1.2,
                      }}
                    >
                      We Launch Your Startup Where Customers Find It.
                    </div>
                    <div
                      style={{ position: "relative", height: 110, marginTop: 8 }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "radial-gradient(ellipse 60% 50% at 50% 55%, #d8d7d2, #ededea 50%, transparent 75%)",
                          borderRadius: "50%",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          left: "44%",
                          top: "42%",
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#ff7a3c",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          left: "60%",
                          top: "50%",
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#36b06a",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          left: "34%",
                          top: "56%",
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#36b06a",
                        }}
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      width: 70,
                      borderLeft: "1px solid #efeeea",
                      padding: 10,
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                    }}
                  >
                    {["82%", "+17%", "428"].map((v) => (
                      <div key={v} style={{ fontSize: 13, fontWeight: 700 }}>
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            background: "#0b0a08",
            color: "#fff",
            padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) 0",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            className="reveal"
            style={{
              maxWidth: 1080,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: 34,
              position: "relative",
              zIndex: 2,
            }}
          >
            <div style={{ gridColumn: "span 1", minWidth: 200 }}>
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                style={{ marginBottom: 16 }}
              >
                <path
                  d="M3 3 L21 21 M21 3 L3 21"
                  stroke="#fff"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
              <p
                style={{
                  fontSize: 13,
                  color: "#8a877f",
                  lineHeight: 1.5,
                  maxWidth: 240,
                  margin: "0 0 18px",
                }}
              >
                Next-gen Performance Marketing for your company Next-gen Performance
                Marketing for your company
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                {["in", "𝕏", "◎"].map((c) => (
                  <span
                    key={c}
                    style={{
                      width: 30,
                      height: 30,
                      border: "1px solid #2a2925",
                      borderRadius: 7,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      color: "#cfccc4",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            {[
              { title: "Primary", items: ["Product", "Use Cases", "Pricing", "Download"] },
              { title: "Primary", items: ["Product", "Use Cases", "Pricing", "Download"] },
              { title: "Company", items: ["About", "Contact", "Careers"] },
            ].map((col, i) => (
              <div key={i}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 18 }}>
                  {col.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 13,
                    fontSize: 13,
                    color: "#8a877f",
                  }}
                >
                  {col.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              fontWeight: 800,
              letterSpacing: ".02em",
              fontSize: "clamp(58px,15vw,200px)",
              color: "#15140f",
              lineHeight: 0.78,
              marginTop: 30,
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            LAUNCHKIT
          </div>
        </footer>
      </div>
    </div>
  );
}

/* shared styles */
const dot: CSSProperties = {
  width: 10,
  height: 10,
  borderRadius: "50%",
  background: "#e6e5e1",
};
const statLabel: CSSProperties = {
  fontSize: 8,
  color: "#bcb9b1",
  textTransform: "uppercase",
  letterSpacing: ".08em",
};
const pin = (l: string, t: string): CSSProperties => ({
  position: "absolute",
  left: l,
  top: t,
  background: "#fff",
  border: "1px solid #ececec",
  borderRadius: 6,
  padding: "3px 7px",
  fontSize: 8,
  color: "#3a3833",
  boxShadow: "0 4px 10px rgba(0,0,0,.06)",
});
const logoCell: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  padding: "26px 12px",
  borderRight: "1px solid #ededea",
  color: "#1d1c18",
};
const sectionH2: CSSProperties = {
  fontSize: "clamp(28px,4.2vw,46px)",
  fontWeight: 700,
  letterSpacing: "-.025em",
  lineHeight: 1.08,
  margin: "0 auto",
  maxWidth: 560,
};
const sectionP: CSSProperties = {
  fontSize: 15,
  color: "#85827b",
  maxWidth: 440,
  margin: "18px auto 26px",
  lineHeight: 1.5,
};
const pillCta: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "#14130f",
  color: "#fff",
  fontSize: 14,
  fontWeight: 500,
  padding: "11px 20px",
  borderRadius: 30,
  textDecoration: "none",
};
const iconCircle: CSSProperties = {
  width: 46,
  height: 46,
  borderRadius: "50%",
  border: "1px solid #e7e6e2",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 16,
};
const dashLine: CSSProperties = {
  flex: 1,
  minWidth: 30,
  maxWidth: 120,
  height: 1,
  borderTop: "2px dashed #dddcd7",
};

function SectionEyebrow({ noMarginTop }: { noMarginTop?: boolean }) {
  return (
    <div
      className={noMarginTop ? undefined : "reveal"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        marginBottom: noMarginTop ? 14 : 18,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#ff5a1f",
        }}
      />
      <span style={{ fontSize: 13, color: "#85827b", fontWeight: 500 }}>
        Features
      </span>
    </div>
  );
}
