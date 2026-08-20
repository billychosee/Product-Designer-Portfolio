import { useState } from "react"

/* ─── tiny icon helpers ─────────────────────────────────────────── */
function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
function ExternalLink({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path
        d="M6 2H2v10h10V8M8 2h4v4M6 8l4-4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
function Github({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}
function Linkedin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function Mail({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M22 6l-10 7L2 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
function Figma({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 2a4 4 0 100 8h4V2H8z" fill="#F24E1E" />
      <path d="M12 2h4a4 4 0 010 8h-4V2z" fill="#FF7262" />
      <path d="M12 14a4 4 0 108 0 4 4 0 00-8 0z" fill="#1ABCFE" />
      <path d="M8 10a4 4 0 000 8h4v-8H8z" fill="#0ACF83" />
      <path d="M8 18a4 4 0 100 4h4v-4H8z" fill="#A259FF" />
    </svg>
  )
}

/* ─── Nav ────────────────────────────────────────────────────────── */
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: "1px solid rgba(28,37,64,0.6)",
        background: "rgba(8,12,24,0.85)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div
        className="container"
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "linear-gradient(135deg, #4F8EF7, #00D4AA)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="mono-font"
              style={{ fontSize: 11, fontWeight: 600, color: "#fff" }}
            >
              BK
            </span>
          </div>
          <span
            style={{ fontWeight: 600, fontSize: 14, letterSpacing: "-0.02em" }}
          >
            Billy Kadyamatimba
          </span>
        </div>

        <div
          className="nav-links-desktop"
          style={{ display: "flex", alignItems: "center", gap: 32 }}
        >
          {["Work", "Case Studies", "About", "Resume"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="link-underline"
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: item === "Resume" ? "#4F8EF7" : "#6B7A99",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                if (item !== "Resume")
                  (e.target as HTMLElement).style.color = "#E8EAF0"
              }}
              onMouseLeave={(e) => {
                if (item !== "Resume")
                  (e.target as HTMLElement).style.color = "#6B7A99"
              }}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          className={`menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>

      <div
        className={`nav-links-mobile ${menuOpen ? "open" : ""}`}
        style={{ padding: "0 20px" }}
      >
        {["Work", "Case Studies", "About", "Resume"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            className="link-underline"
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: item === "Resume" ? "#4F8EF7" : "#6B7A99",
              textDecoration: "none",
              transition: "color 0.15s",
            }}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingBottom: 60,
        paddingTop: 80,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial glow */}
      <div
        className="glow-large"
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(79,142,247,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="glow-small"
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,170,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="container hero-grid-mobile hero-grid-tablet"
        style={{ width: "100%" }}
      >
        {/* Status pill */}
        <div style={{ marginBottom: 40 }}>
          <span
            className="tag"
            style={{
              background: "rgba(0,212,170,0.08)",
              border: "1px solid rgba(0,212,170,0.2)",
              color: "#00D4AA",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#00D4AA",
                animation: "pulse 2s infinite",
              }}
            />
            Available for new projects
          </span>
        </div>

        <div
          className="hero-grid-mobile hero-grid-tablet"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 360px",
            gap: 64,
            alignItems: "flex-end",
          }}
        >
          {/* Left: headline */}
          <div>
            <h1
              className="display-font hero-title-mobile"
              style={{
                fontSize: "clamp(72px, 7.5vw, 108px)",
                fontWeight: 400,
                lineHeight: 1.0,
                margin: 0,
                letterSpacing: "-0.03em",
                color: "#E8EAF0",
              }}
            >
              Billy
              <br />
              <span
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(232,234,240,0.4)",
                }}
              >
                Kadya
              </span>
              <span style={{ fontStyle: "italic" }}>matimba</span>
            </h1>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 32,
                marginTop: 40,
              }}
            >
              <p
                style={{
                  fontSize: 17,
                  color: "#6B7A99",
                  fontWeight: 400,
                  lineHeight: 1.6,
                  margin: 0,
                  maxWidth: 480,
                }}
              >
                Product Designer specializing in{" "}
                <span style={{ color: "#4F8EF7" }}>fintech</span>,{" "}
                <span style={{ color: "#00D4AA" }}>digital products</span>, and{" "}
                <span style={{ color: "#7C6AF7" }}>design systems</span> —
                crafting interfaces that convert complexity into clarity.
              </p>
            </div>

            <div
              className="hero-buttons-mobile"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 40,
              }}
            >
              <a
                href="#case-study"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#4F8EF7",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  padding: "12px 24px",
                  borderRadius: 10,
                  textDecoration: "none",
                  transition: "background 0.15s, transform 0.15s",
                  letterSpacing: "-0.01em",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#6AA4F9"
                  ;(e.currentTarget as HTMLElement).style.transform =
                    "translateY(-1px)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#4F8EF7"
                  ;(e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)"
                }}
              >
                View Case Studies <ArrowRight size={15} />
              </a>
              <a
                href="#resume"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "transparent",
                  color: "#6B7A99",
                  fontSize: 14,
                  fontWeight: 500,
                  padding: "12px 24px",
                  borderRadius: 10,
                  textDecoration: "none",
                  border: "1px solid #1C2540",
                  transition: "border-color 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "#4F8EF7"
                  ;(e.currentTarget as HTMLElement).style.color = "#E8EAF0"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "#1C2540"
                  ;(e.currentTarget as HTMLElement).style.color = "#6B7A99"
                }}
              >
                Download Resume <ExternalLink />
              </a>
            </div>
          </div>

          {/* Right: stat bento mini-grid */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Years experience", value: "5+", sub: "2019 – Present" },
              {
                label: "Products shipped",
                value: "23",
                sub: "Across 3 continents",
              },
              {
                label: "Users impacted",
                value: "2.4M",
                sub: "Fintech & e-commerce",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bento-card"
                style={{
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    className="mono-font"
                    style={{
                      fontSize: 10,
                      color: "#6B7A99",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {stat.label}
                  </div>
                  <div style={{ fontSize: 10, color: "#3D4A6A", marginTop: 2 }}>
                    {stat.sub}
                  </div>
                </div>
                <div
                  className="display-font overview-stat-value"
                  style={{ fontSize: 36, color: "#E8EAF0", fontWeight: 400 }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Case Study ─────────────────────────────────────────────────── */
const CASE_TABS = ["Overview", "Research", "Ideation", "UI Showcase", "Results"]

function CaseStudy() {
  const [tab, setTab] = useState(0)

  return (
    <section id="case-study" className="container section-py">
      {/* Section header */}
      <div style={{ marginBottom: 56 }}>
        <div className="section-label" style={{ marginBottom: 16 }}>
          Featured Case Study · 01
        </div>
        <div
          className="casestudy-header-mobile casestudy-header-tablet"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "flex-end",
            gap: 32,
          }}
        >
          <h2
            className="display-font casestudy-title-mobile"
            style={{
              fontSize: 54,
              fontWeight: 400,
              margin: 0,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#E8EAF0",
            }}
          >
            NovaPay — Reimagining{" "}
            <span style={{ fontStyle: "italic", color: "#4F8EF7" }}>
              cross-border
            </span>
            <br />
            payments for African SMEs
          </h2>
          <div
            className="casestudy-tags-tablet"
            style={{ display: "flex", gap: 8 }}
          >
            {["Fintech", "Mobile + Web", "B2B"].map((t) => (
              <span
                key={t}
                className="tag"
                style={{
                  background: "rgba(79,142,247,0.08)",
                  border: "1px solid rgba(79,142,247,0.18)",
                  color: "#4F8EF7",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tab nav */}
      <div
        className="tab-nav-scroll"
        style={{
          display: "flex",
          gap: 2,
          marginBottom: 40,
          background: "#0F1525",
          padding: 4,
          borderRadius: 12,
          width: "100%",
          border: "1px solid #1C2540",
          overflowX: "auto",
        }}
      >
        {CASE_TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              fontFamily: "inherit",
              transition: "all 0.15s",
              background: tab === i ? "#1C2540" : "transparent",
              color: tab === i ? "#E8EAF0" : "#6B7A99",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 0 && <OverviewTab />}
      {tab === 1 && <ResearchTab />}
      {tab === 2 && <IdeationTab />}
      {tab === 3 && <UIShowcaseTab />}
      {tab === 4 && <ResultsTab />}
    </section>
  )
}

function OverviewTab() {
  return (
    <div
      className="overview-grid-mobile"
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}
    >
      {/* Problem */}
      <div
        className="bento-card overview-problem-mobile"
        style={{ padding: 32, gridColumn: "span 2" }}
      >
        <div className="section-label" style={{ marginBottom: 16 }}>
          The Problem
        </div>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: "#B0B9D0",
            margin: 0,
            fontWeight: 400,
          }}
        >
          African SMEs lose{" "}
          <span style={{ color: "#F97316", fontWeight: 600 }}>
            8–12% of transaction value
          </span>{" "}
          to opaque FX margins and fragmented multi-bank flows. Existing tools
          were built for enterprises — too complex, too expensive, too slow for
          the 40M+ small businesses driving intra-Africa trade.
        </p>
        <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
          {[
            { icon: "⏱", label: "Avg. transfer time", val: "3.2 days" },
            { icon: "💸", label: "Hidden fee rate", val: "8–12%" },
            { icon: "📱", label: "Mobile-first users", val: "91%" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid #1C2540",
                borderRadius: 10,
                padding: "14px 16px",
              }}
            >
              <div style={{ fontSize: 18 }}>{s.icon}</div>
              <div
                className="mono-font"
                style={{
                  fontSize: 9,
                  color: "#6B7A99",
                  marginTop: 8,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#E8EAF0",
                  marginTop: 4,
                }}
              >
                {s.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Role & Impact */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="bento-card" style={{ padding: 28, flex: 1 }}>
          <div className="section-label" style={{ marginBottom: 14 }}>
            My Role
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              "Lead Product Designer",
              "UX Research",
              "Design Systems",
              "Stakeholder Facilitation",
            ].map((r) => (
              <div
                key={r}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  color: "#B0B9D0",
                }}
              >
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#4F8EF7",
                  }}
                />
                {r}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: "1px solid #1C2540",
            }}
          >
            <div
              className="mono-font"
              style={{
                fontSize: 9,
                color: "#6B7A99",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Timeline
            </div>
            <div style={{ fontSize: 13, color: "#B0B9D0", marginTop: 4 }}>
              Jan 2024 – Jun 2024 · 6 months
            </div>
          </div>
        </div>

        <div className="metric-badge" style={{ padding: 24, borderRadius: 14 }}>
          <div
            className="section-label"
            style={{ marginBottom: 10, color: "#00D4AA" }}
          >
            Key Impact
          </div>
          <div
            className="display-font overview-stat-value"
            style={{ fontSize: 48, color: "#00D4AA", lineHeight: 1 }}
          >
            34%
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#6B9E8A",
              marginTop: 6,
              lineHeight: 1.5,
            }}
          >
            reduction in task-completion time across core payment flows
          </div>
        </div>
      </div>
    </div>
  )
}

function ResearchTab() {
  const insights = [
    {
      num: "01",
      title: "Trust is the primary barrier",
      body: "Users don't fear complexity — they fear losing money to hidden costs. Transparency beats simplicity.",
      color: "#4F8EF7",
    },
    {
      num: "02",
      title: "WhatsApp is the de facto OS",
      body: "87% of SME owners manage business finances through WhatsApp threads. Any new tool must integrate or mirror that mental model.",
      color: "#00D4AA",
    },
    {
      num: "03",
      title: "Confirmation is currency",
      body: "Users need real-time receipts at every micro-step. A 2-second delay feels like a failed transaction.",
      color: "#7C6AF7",
    },
    {
      num: "04",
      title: "Multi-currency = multi-identity",
      body: "Businesses operate in 2–4 currencies simultaneously. Wallet switching is the highest-friction moment.",
      color: "#F97316",
    },
  ]

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Research methods */}
      <div
        className="research-methods-mobile"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
        }}
      >
        {[
          {
            method: "User Interviews",
            n: "24 participants",
            detail: "Ghana, Nigeria, Kenya",
          },
          {
            method: "Diary Studies",
            n: "2-week study",
            detail: "8 SME owners tracked",
          },
          {
            method: "Competitive Audit",
            n: "12 products",
            detail: "FX, neobank, B2B",
          },
          {
            method: "Journey Mapping",
            n: "4 flows mapped",
            detail: "End-to-end payment arcs",
          },
        ].map((m) => (
          <div key={m.method} className="bento-card" style={{ padding: 22 }}>
            <div
              className="mono-font"
              style={{
                fontSize: 9,
                color: "#6B7A99",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {m.method}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: "#E8EAF0",
                marginTop: 10,
              }}
            >
              {m.n}
            </div>
            <div style={{ fontSize: 12, color: "#4A5570", marginTop: 4 }}>
              {m.detail}
            </div>
          </div>
        ))}
      </div>

      {/* User journey map placeholder */}
      <div className="bento-card" style={{ padding: 32 }}>
        <div className="section-label" style={{ marginBottom: 20 }}>
          User Journey Map — SME Owner: First International Transfer
        </div>
        <div
          className="journey-map-scroll journey-map-flex"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 0,
          }}
        >
          {[
            {
              phase: "Awareness",
              emotion: "😐",
              pain: 2,
              label: "Hears about NovaPay from peer",
            },
            {
              phase: "Sign-up",
              emotion: "🤔",
              pain: 3,
              label: "KYC friction, document upload",
            },
            {
              phase: "Onboarding",
              emotion: "😟",
              pain: 4,
              label: "Multi-step wallet setup unclear",
            },
            {
              phase: "First Send",
              emotion: "😰",
              pain: 5,
              label: "FX rate confusion, fee anxiety",
            },
            {
              phase: "Confirmation",
              emotion: "😅",
              pain: 2,
              label: "Real-time receipt received",
            },
            {
              phase: "Repeat",
              emotion: "😊",
              pain: 1,
              label: "Saved recipients, muscle memory",
            },
          ].map((step, i) => (
            <div
              key={step.phase}
              style={{
                borderRight: i < 5 ? "1px solid #1C2540" : "none",
                padding: "0 20px 0 0",
                marginRight: i < 5 ? 0 : 0,
              }}
            >
              <div style={{ paddingLeft: i > 0 ? 20 : 0 }}>
                <div
                  className="mono-font"
                  style={{
                    fontSize: 9,
                    color: "#6B7A99",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {step.phase}
                </div>
                <div style={{ fontSize: 24, margin: "12px 0 8px" }}>
                  {step.emotion}
                </div>
                {/* pain meter */}
                <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      style={{
                        width: 16,
                        height: 3,
                        borderRadius: 2,
                        background:
                          n <= step.pain
                            ? step.pain >= 4
                              ? "#F97316"
                              : step.pain >= 3
                                ? "#EAB308"
                                : "#4F8EF7"
                            : "#1C2540",
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{ fontSize: 11, color: "#6B7A99", lineHeight: 1.5 }}
                >
                  {step.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Emotion curve */}
        <div
          style={{
            marginTop: 28,
            padding: "16px 0 0",
            borderTop: "1px solid #1C2540",
          }}
        >
          <div
            className="mono-font"
            style={{
              fontSize: 9,
              color: "#6B7A99",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 10,
            }}
          >
            Pain intensity curve
          </div>
          <svg width="100%" height="48" viewBox="0 0 600 48">
            <defs>
              <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4F8EF7" />
                <stop offset="55%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#00D4AA" />
              </linearGradient>
            </defs>
            <polyline
              points="50,36 150,30 250,22 350,8 450,34 550,40"
              fill="none"
              stroke="url(#curveGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[50, 150, 250, 350, 450, 550].map((x, i) => {
              const ys = [36, 30, 22, 8, 34, 40]
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={ys[i]}
                  r="4"
                  fill="#080C18"
                  stroke="url(#curveGrad)"
                  strokeWidth="2"
                />
              )
            })}
          </svg>
        </div>
      </div>

      {/* Insights grid */}
      <div
        className="research-insights-mobile"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
        }}
      >
        {insights.map((ins) => (
          <div key={ins.num} className="bento-card" style={{ padding: 24 }}>
            <div
              className="mono-font"
              style={{ fontSize: 11, fontWeight: 600, color: ins.color }}
            >
              {ins.num}
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#E8EAF0",
                margin: "10px 0 8px",
                lineHeight: 1.4,
              }}
            >
              {ins.title}
            </div>
            <div style={{ fontSize: 12, color: "#6B7A99", lineHeight: 1.6 }}>
              {ins.body}
            </div>
            <div
              style={{
                marginTop: 16,
                height: 2,
                background: `linear-gradient(90deg, ${ins.color}, transparent)`,
                borderRadius: 1,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function IdeationTab() {
  const screens = [
    {
      label: "Information Architecture",
      desc: "Flat nav, 3-tab structure, wallet switching at the top level",
    },
    {
      label: "Low-fi Wireframes",
      desc: "Paper → Figma. 14 screens validated with 6 users in 3 days",
    },
    {
      label: "Interaction Model",
      desc: "Progressive disclosure: show amounts first, fees on confirmation",
    },
  ]

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div
        className="ideation-grid-mobile"
        style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}
      >
        {/* Wireframe mockup block */}
        <div className="bento-card" style={{ padding: 32 }}>
          <div className="section-label" style={{ marginBottom: 20 }}>
            Wireframe Iteration · v3
          </div>
          <div
            className="wireframe-grid-mobile"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
            }}
          >
            {[
              { title: "Dashboard", rows: [60, 30, 80, 45] },
              { title: "Send Money", rows: [40, 70, 35, 60] },
              { title: "Confirm", rows: [90, 25, 55, 70] },
            ].map((wf) => (
              <div
                key={wf.title}
                style={{
                  background: "#060912",
                  border: "1px solid #1C2540",
                  borderRadius: 10,
                  overflow: "hidden",
                }}
              >
                {/* mini chrome */}
                <div
                  style={{
                    padding: "8px 10px",
                    borderBottom: "1px solid #1C2540",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      color: "#4A5570",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    {wf.title}
                  </div>
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#1C2540",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: 10,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  {wf.rows.map((w, i) => (
                    <div
                      key={i}
                      style={{
                        height: 8,
                        width: `${w}%`,
                        background: i === 0 ? "#1C2540" : "#131929",
                        borderRadius: 3,
                      }}
                    />
                  ))}
                  <div
                    style={{
                      height: 28,
                      background: "rgba(79,142,247,0.15)",
                      border: "1px solid rgba(79,142,247,0.2)",
                      borderRadius: 4,
                      marginTop: 4,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            {screens.map((s) => (
              <div
                key={s.label}
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "12px 0",
                  borderBottom: "1px solid #1C2540",
                }}
              >
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#4F8EF7",
                    marginTop: 6,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: "#E8EAF0" }}
                  >
                    {s.label}
                  </div>
                  <div style={{ fontSize: 12, color: "#6B7A99", marginTop: 2 }}>
                    {s.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HMW + Design principles */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="bento-card" style={{ padding: 24 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>
              How Might We
            </div>
            {[
              "Make FX rates feel fair and transparent?",
              "Reduce the cognitive load of multi-currency switching?",
              "Build trust without adding friction to KYC?",
            ].map((q, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 14px",
                  marginBottom: 8,
                  background: "rgba(79,142,247,0.04)",
                  border: "1px solid rgba(79,142,247,0.12)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "#8898BA",
                  lineHeight: 1.5,
                }}
              >
                "{q}"
              </div>
            ))}
          </div>

          <div className="bento-card" style={{ padding: 24, flex: 1 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>
              Design Principles
            </div>
            {[
              { p: "Radical transparency", c: "#4F8EF7" },
              { p: "Progressive complexity", c: "#00D4AA" },
              { p: "Confirmation-first", c: "#7C6AF7" },
              { p: "Familiar patterns", c: "#F97316" },
            ].map(({ p, c }) => (
              <div
                key={p}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 0",
                  borderBottom: "1px solid #1C2540",
                  fontSize: 13,
                  color: "#B0B9D0",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 16,
                    borderRadius: 2,
                    background: c,
                    flexShrink: 0,
                  }}
                />
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function UIShowcaseTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div className="section-label">Final UI · High Fidelity</div>

      {/* Desktop frame — wide */}
      <div className="frame-desktop" style={{ width: "100%" }}>
        <div className="frame-bar">
          <div className="frame-dot" style={{ background: "#FF5F57" }} />
          <div className="frame-dot" style={{ background: "#FEBC2E" }} />
          <div className="frame-dot" style={{ background: "#28C840" }} />
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                background: "#0A0E1A",
                border: "1px solid #1C2540",
                borderRadius: 6,
                padding: "4px 80px",
                fontSize: 11,
                color: "#4A5570",
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              app.novapay.africa/dashboard
            </div>
          </div>
        </div>

        {/* App UI */}
        <div
          className="ui-showcase-grid-mobile ui-showcase-grid-tablet app-grid-height"
          style={{ display: "grid", gridTemplateColumns: "220px 1fr" }}
        >
          {/* Sidebar */}
          <div
            style={{
              borderRight: "1px solid #1C2540",
              padding: 24,
              background: "#080C18",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: "linear-gradient(135deg, #4F8EF7, #00D4AA)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 11, color: "#fff", fontWeight: 700 }}>
                  N
                </span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#E8EAF0" }}>
                NovaPay
              </span>
            </div>
            {[
              "Dashboard",
              "Send Money",
              "Wallets",
              "Transactions",
              "Recipients",
              "Settings",
            ].map((item, i) => (
              <div
                key={item}
                style={{
                  padding: "9px 12px",
                  borderRadius: 8,
                  marginBottom: 2,
                  fontSize: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: i === 0 ? "rgba(79,142,247,0.12)" : "transparent",
                  color: i === 0 ? "#4F8EF7" : "#6B7A99",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: i === 0 ? "#4F8EF7" : "#1C2540",
                  }}
                />
                {item}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ padding: 28, overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <div>
                <div
                  style={{ fontSize: 18, fontWeight: 600, color: "#E8EAF0" }}
                >
                  Good morning, Amara
                </div>
                <div style={{ fontSize: 12, color: "#6B7A99", marginTop: 2 }}>
                  Tuesday, 19 Aug 2026
                </div>
              </div>
              <button
                style={{
                  background: "#4F8EF7",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 18px",
                  fontSize: 12,
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                + Send Money
              </button>
            </div>

            {/* Balance cards */}
            <div
              className="balance-cards-mobile"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
                marginBottom: 24,
              }}
            >
              {[
                {
                  currency: "USD",
                  flag: "🇺🇸",
                  balance: "12,450.00",
                  change: "+2.3%",
                },
                {
                  currency: "GHS",
                  flag: "🇬🇭",
                  balance: "87,320.50",
                  change: "+0.8%",
                },
                {
                  currency: "NGN",
                  flag: "🇳🇬",
                  balance: "4,100,000",
                  change: "-0.4%",
                },
              ].map((w) => (
                <div
                  key={w.currency}
                  style={{
                    background: "rgba(79,142,247,0.06)",
                    border: "1px solid #1C2540",
                    borderRadius: 10,
                    padding: "14px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{w.flag}</span>
                    <span
                      style={{
                        fontSize: 10,
                        color: w.change.startsWith("+") ? "#00D4AA" : "#F97316",
                        fontFamily: "JetBrains Mono, monospace",
                      }}
                    >
                      {w.change}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: "#6B7A99",
                      marginBottom: 2,
                      fontFamily: "JetBrains Mono, monospace",
                      textTransform: "uppercase",
                    }}
                  >
                    {w.currency}
                  </div>
                  <div
                    style={{ fontSize: 16, fontWeight: 600, color: "#E8EAF0" }}
                  >
                    {w.balance}
                  </div>
                </div>
              ))}
            </div>

            {/* Activity chart placeholder */}
            <div
              style={{
                background: "#0A0E1A",
                border: "1px solid #1C2540",
                borderRadius: 10,
                padding: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{ fontSize: 12, fontWeight: 600, color: "#E8EAF0" }}
                >
                  Transaction Volume
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#6B7A99",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  Last 7 days
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  alignItems: "flex-end",
                  height: 64,
                }}
              >
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="chart-bar"
                    style={{ flex: 1, height: `${h}%` }}
                  />
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 8,
                }}
              >
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      fontSize: 9,
                      color: "#3D4A6A",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile frames row */}
      <div
        className="mobile-frames-grid-mobile"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          justifyItems: "center",
        }}
      >
        {[
          {
            screen: "Home",
            content: (
              <div style={{ padding: 14 }}>
                <div
                  style={{ fontSize: 10, color: "#6B7A99", marginBottom: 4 }}
                >
                  Total Balance
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#E8EAF0",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  $12,450.00
                </div>
                <div
                  style={{ height: 1, background: "#1C2540", margin: "12px 0" }}
                />
                <div style={{ fontSize: 9, color: "#00D4AA", marginBottom: 8 }}>
                  QUICK ACTIONS
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {["Send", "Receive", "FX"].map((a) => (
                    <div
                      key={a}
                      style={{
                        flex: 1,
                        background: "rgba(79,142,247,0.1)",
                        borderRadius: 6,
                        padding: "8px 4px",
                        textAlign: "center",
                        fontSize: 9,
                        color: "#4F8EF7",
                      }}
                    >
                      {a}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, fontSize: 9, color: "#6B7A99" }}>
                  RECENT
                </div>
                {[
                  { name: "Kofi A.", amt: "-$240", t: "2h ago" },
                  { name: "Fatima K.", amt: "+$80", t: "5h ago" },
                ].map((tx) => (
                  <div
                    key={tx.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px 0",
                      borderBottom: "1px solid #1C2540",
                      fontSize: 10,
                    }}
                  >
                    <span style={{ color: "#B0B9D0" }}>{tx.name}</span>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          color: tx.amt.startsWith("+") ? "#00D4AA" : "#E8EAF0",
                        }}
                      >
                        {tx.amt}
                      </div>
                      <div style={{ color: "#3D4A6A", fontSize: 8 }}>
                        {tx.t}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
          {
            screen: "Send",
            content: (
              <div style={{ padding: 14 }}>
                <div
                  style={{
                    fontSize: 10,
                    color: "#4F8EF7",
                    marginBottom: 10,
                    fontWeight: 600,
                  }}
                >
                  Send Money
                </div>
                <div
                  style={{
                    background: "#0A0E1A",
                    borderRadius: 8,
                    padding: 10,
                    marginBottom: 8,
                    border: "1px solid #1C2540",
                  }}
                >
                  <div
                    style={{ fontSize: 8, color: "#6B7A99", marginBottom: 4 }}
                  >
                    RECIPIENT
                  </div>
                  <div style={{ fontSize: 11, color: "#E8EAF0" }}>
                    Kofi Asante · GH
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(79,142,247,0.08)",
                    borderRadius: 8,
                    padding: 10,
                    border: "1px solid rgba(79,142,247,0.2)",
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{ fontSize: 8, color: "#4F8EF7", marginBottom: 4 }}
                  >
                    AMOUNT (USD)
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      color: "#E8EAF0",
                      fontWeight: 700,
                      fontFamily: "JetBrains Mono",
                    }}
                  >
                    $500
                  </div>
                </div>
                <div
                  style={{
                    background: "#0A0E1A",
                    borderRadius: 8,
                    padding: 10,
                    border: "1px solid #1C2540",
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 9,
                    }}
                  >
                    <span style={{ color: "#6B7A99" }}>FX Rate</span>
                    <span
                      style={{ color: "#00D4AA", fontFamily: "JetBrains Mono" }}
                    >
                      1 USD = 11.8 GHS
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 9,
                      marginTop: 6,
                    }}
                  >
                    <span style={{ color: "#6B7A99" }}>Fee</span>
                    <span
                      style={{ color: "#E8EAF0", fontFamily: "JetBrains Mono" }}
                    >
                      $2.50
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    background: "#4F8EF7",
                    borderRadius: 8,
                    padding: "9px 0",
                    textAlign: "center",
                    fontSize: 11,
                    color: "#fff",
                    fontWeight: 600,
                  }}
                >
                  Confirm →
                </div>
              </div>
            ),
          },
          {
            screen: "FX Rates",
            content: (
              <div style={{ padding: 14 }}>
                <div
                  style={{
                    fontSize: 10,
                    color: "#4F8EF7",
                    marginBottom: 10,
                    fontWeight: 600,
                  }}
                >
                  Live Rates
                </div>
                {[
                  { pair: "USD/GHS", rate: "11.82", delta: "+0.3%" },
                  { pair: "USD/NGN", rate: "1,621", delta: "-0.8%" },
                  { pair: "USD/KES", rate: "129.4", delta: "+0.1%" },
                  { pair: "GHS/NGN", rate: "137.1", delta: "+0.5%" },
                ].map((r) => (
                  <div
                    key={r.pair}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "9px 0",
                      borderBottom: "1px solid #1C2540",
                    }}
                  >
                    <span
                      className="mono-font"
                      style={{ fontSize: 10, color: "#B0B9D0" }}
                    >
                      {r.pair}
                    </span>
                    <div style={{ textAlign: "right" }}>
                      <div
                        className="mono-font"
                        style={{ fontSize: 11, color: "#E8EAF0" }}
                      >
                        {r.rate}
                      </div>
                      <div
                        className="mono-font"
                        style={{
                          fontSize: 8,
                          color: r.delta.startsWith("+")
                            ? "#00D4AA"
                            : "#F97316",
                        }}
                      >
                        {r.delta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
          {
            screen: "Receipt",
            content: (
              <div style={{ padding: 14 }}>
                <div style={{ textAlign: "center", marginBottom: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "rgba(0,212,170,0.15)",
                      border: "2px solid #00D4AA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 8px",
                    }}
                  >
                    <span style={{ fontSize: 16, color: "#00D4AA" }}>✓</span>
                  </div>
                  <div
                    style={{ fontSize: 11, fontWeight: 700, color: "#E8EAF0" }}
                  >
                    Sent Successfully
                  </div>
                  <div style={{ fontSize: 9, color: "#6B7A99", marginTop: 2 }}>
                    Transaction confirmed
                  </div>
                </div>
                <div
                  style={{
                    background: "#0A0E1A",
                    borderRadius: 8,
                    padding: 12,
                    border: "1px solid #1C2540",
                  }}
                >
                  {[
                    { label: "Amount sent", val: "$500.00" },
                    { label: "Received (GHS)", val: "5,900.00" },
                    { label: "Fee", val: "$2.50" },
                    { label: "Ref #", val: "NP-20240819" },
                  ].map((d) => (
                    <div
                      key={d.label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 9,
                        padding: "5px 0",
                        borderBottom: "1px solid #131929",
                      }}
                    >
                      <span style={{ color: "#6B7A99" }}>{d.label}</span>
                      <span className="mono-font" style={{ color: "#E8EAF0" }}>
                        {d.val}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      textAlign: "center",
                      border: "1px solid #1C2540",
                      borderRadius: 6,
                      fontSize: 9,
                      color: "#6B7A99",
                    }}
                  >
                    Share
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      textAlign: "center",
                      background: "#4F8EF7",
                      borderRadius: 6,
                      fontSize: 9,
                      color: "#fff",
                    }}
                  >
                    Done
                  </div>
                </div>
              </div>
            ),
          },
        ].map((frame) => (
          <div
            key={frame.screen}
            className="frame-mobile"
            style={{ width: 200, flexShrink: 0 }}
          >
            <div className="frame-notch">
              <div
                style={{
                  width: 48,
                  height: 6,
                  background: "#1C2540",
                  borderRadius: 3,
                }}
              />
            </div>
            <div
              style={{
                padding: "4px 0",
                borderBottom: "1px solid #1C2540",
                textAlign: "center",
              }}
            >
              <span
                className="mono-font"
                style={{
                  fontSize: 8,
                  color: "#4A5570",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {frame.screen}
              </span>
            </div>
            {frame.content}
          </div>
        ))}
      </div>
    </div>
  )
}

function ResultsTab() {
  const metrics = [
    {
      label: "Task completion ↑",
      value: "34%",
      sub: "vs. previous product",
      color: "#4F8EF7",
    },
    {
      label: "Onboarding drop-off ↓",
      value: "61%",
      sub: "reduced from 73% to 28%",
      color: "#00D4AA",
    },
    {
      label: "NPS score",
      value: "+52",
      sub: "up from +14 pre-launch",
      color: "#7C6AF7",
    },
    {
      label: "Support tickets ↓",
      value: "43%",
      sub: "FX confusion tickets",
      color: "#F97316",
    },
  ]

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Top metrics */}
      <div
        className="results-metrics-mobile results-grid-tablet"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
        }}
      >
        {metrics.map((m) => (
          <div
            key={m.label}
            className="bento-card"
            style={{ padding: 28, borderColor: `${m.color}22` }}
          >
            <div
              className="display-font results-metric-value"
              style={{
                fontSize: 56,
                color: m.color,
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#E8EAF0",
                marginTop: 10,
              }}
            >
              {m.label}
            </div>
            <div style={{ fontSize: 11, color: "#6B7A99", marginTop: 4 }}>
              {m.sub}
            </div>
            <div
              style={{
                marginTop: 16,
                height: 2,
                background: `linear-gradient(90deg, ${m.color}, transparent)`,
                borderRadius: 1,
              }}
            />
          </div>
        ))}
      </div>

      {/* Before/after + learnings */}
      <div
        className="results-before-after-mobile before-after-tablet"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
      >
        <div className="bento-card" style={{ padding: 28 }}>
          <div className="section-label" style={{ marginBottom: 18 }}>
            Before vs. After
          </div>
          {[
            {
              label: "Transfer time",
              before: "3.2 days",
              after: "4 hours",
              pct: 95,
            },
            {
              label: "FX transparency",
              before: "Hidden",
              after: "Real-time",
              pct: 100,
            },
            {
              label: "Steps to send money",
              before: "11 steps",
              after: "4 steps",
              pct: 80,
            },
            { label: "Error rate", before: "18%", after: "4.2%", pct: 77 },
          ].map((row) => (
            <div key={row.label} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 12, color: "#B0B9D0" }}>
                  {row.label}
                </span>
                <div style={{ display: "flex", gap: 12 }}>
                  <span
                    className="mono-font"
                    style={{
                      fontSize: 10,
                      color: "#6B7A99",
                      textDecoration: "line-through",
                    }}
                  >
                    {row.before}
                  </span>
                  <span
                    className="mono-font"
                    style={{ fontSize: 10, color: "#00D4AA" }}
                  >
                    {row.after}
                  </span>
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bento-card" style={{ padding: 28 }}>
          <div className="section-label" style={{ marginBottom: 18 }}>
            What I Learned
          </div>
          {[
            {
              n: "01",
              l: "Ship ugly, test fast",
              b: "Early wireframes revealed critical flow errors that polished mocks would have hidden for weeks.",
            },
            {
              n: "02",
              l: "Trust > Features",
              b: "Adding a live FX ticker was the single highest-impact change, despite being a 2-day build.",
            },
            {
              n: "03",
              l: "Context is everything",
              b: "Designs that tested well in Lagos failed in Accra — network latency changed perceived reliability entirely.",
            },
          ].map((item) => (
            <div
              key={item.n}
              style={{
                display: "flex",
                gap: 14,
                padding: "14px 0",
                borderBottom: "1px solid #1C2540",
              }}
            >
              <span
                className="mono-font"
                style={{
                  fontSize: 10,
                  color: "#4F8EF7",
                  fontWeight: 600,
                  flexShrink: 0,
                  paddingTop: 2,
                }}
              >
                {item.n}
              </span>
              <div>
                <div
                  style={{ fontSize: 13, fontWeight: 600, color: "#E8EAF0" }}
                >
                  {item.l}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#6B7A99",
                    marginTop: 4,
                    lineHeight: 1.6,
                  }}
                >
                  {item.b}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Secondary Projects Grid ────────────────────────────────────── */
function ProjectsGrid() {
  const projects = [
    {
      title: "ClearLedger",
      category: "Fintech · B2B SaaS",
      desc: "Automated reconciliation dashboard for finance teams managing 10K+ transactions/month. Reduced manual work by 68%.",
      tags: ["Fintech", "Dashboard", "Design System"],
      impact: "68% time saved",
      color: "#4F8EF7",
      year: "2023",
      imgBg: "#0A1428",
      graphic: (
        <svg width="100%" height="100%" viewBox="0 0 240 130">
          <rect
            x="10"
            y="10"
            width="220"
            height="110"
            rx="8"
            fill="#0F1525"
            stroke="#1C2540"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={20 + i * 40}
              y={30 + Math.sin(i) * 20}
              width="32"
              height={40 + i * 8}
              rx="3"
              fill={`rgba(79,142,247,${0.3 + i * 0.12})`}
            />
          ))}
          <line
            x1="10"
            y1="100"
            x2="230"
            y2="100"
            stroke="#1C2540"
            strokeWidth="1"
          />
        </svg>
      ),
    },
    {
      title: "Kente Commerce",
      category: "E-commerce · Consumer",
      desc: "Fashion marketplace for West African designers reaching global buyers. Designed from discovery to checkout.",
      tags: ["E-commerce", "Mobile-first", "Consumer"],
      impact: "+41% conversion",
      color: "#F97316",
      year: "2023",
      imgBg: "#1A0A00",
      graphic: (
        <svg width="100%" height="100%" viewBox="0 0 240 130">
          <rect
            x="10"
            y="10"
            width="100"
            height="110"
            rx="8"
            fill="#0F1525"
            stroke="#1C2540"
          />
          <rect
            x="130"
            y="10"
            width="100"
            height="50"
            rx="8"
            fill="#0F1525"
            stroke="#1C2540"
          />
          <rect
            x="130"
            y="70"
            width="100"
            height="50"
            rx="8"
            fill="#0F1525"
            stroke="#1C2540"
          />
          <rect
            x="20"
            y="20"
            width="80"
            height="60"
            rx="4"
            fill="rgba(249,115,22,0.15)"
          />
          <rect x="20" y="88" width="50" height="6" rx="2" fill="#1C2540" />
          <rect x="20" y="100" width="35" height="6" rx="2" fill="#1C2540" />
          <rect
            x="140"
            y="20"
            width="80"
            height="30"
            rx="4"
            fill="rgba(249,115,22,0.1)"
          />
          <rect
            x="140"
            y="80"
            width="60"
            height="20"
            rx="4"
            fill="rgba(249,115,22,0.2)"
          />
        </svg>
      ),
    },
    {
      title: "Volta DS",
      category: "Design Systems · Internal Tool",
      desc: "End-to-end design system: tokens, components, documentation, and Figma library covering 200+ components.",
      tags: ["Design System", "Figma", "Documentation"],
      impact: "200+ components",
      color: "#00D4AA",
      year: "2022",
      imgBg: "#001A15",
      graphic: (
        <svg width="100%" height="100%" viewBox="0 0 240 130">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={10 + col * 57}
                y={10 + row * 37}
                width="50"
                height="30"
                rx="6"
                fill={`rgba(0,212,170,${0.05 + (row + col) * 0.04})`}
                stroke={`rgba(0,212,170,${0.1 + (row + col) * 0.04})`}
                strokeWidth="1"
              />
            )),
          )}
        </svg>
      ),
    },
    {
      title: "PocketPulse",
      category: "Consumer Finance · iOS",
      desc: "Personal budgeting app using ML to automatically categorize spending and surface actionable saving habits.",
      tags: ["iOS", "Consumer", "ML-powered"],
      impact: "4.8★ App Store",
      color: "#7C6AF7",
      year: "2024",
      imgBg: "#100A1A",
      graphic: (
        <svg width="100%" height="100%" viewBox="0 0 240 130">
          <circle
            cx="120"
            cy="65"
            r="50"
            fill="none"
            stroke="#1C2540"
            strokeWidth="12"
          />
          <circle
            cx="120"
            cy="65"
            r="50"
            fill="none"
            stroke="rgba(124,106,247,0.6)"
            strokeWidth="12"
            strokeDasharray="157 157"
            strokeDashoffset="47"
            strokeLinecap="round"
            transform="rotate(-90 120 65)"
          />
          <circle
            cx="120"
            cy="65"
            r="50"
            fill="none"
            stroke="rgba(0,212,170,0.4)"
            strokeWidth="12"
            strokeDasharray="50 264"
            strokeDashoffset="-110"
            strokeLinecap="round"
            transform="rotate(-90 120 65)"
          />
          <text
            x="120"
            y="60"
            textAnchor="middle"
            fontSize="14"
            fill="#E8EAF0"
            fontWeight="600"
          >
            $2,840
          </text>
          <text x="120" y="76" textAnchor="middle" fontSize="9" fill="#6B7A99">
            of $4,000
          </text>
        </svg>
      ),
    },
  ]

  return (
    <section id="work" className="container section-py">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 48,
        }}
      >
        <div>
          <div className="section-label" style={{ marginBottom: 12 }}>
            Selected Work · 02
          </div>
          <h2
            className="display-font"
            style={{
              fontSize: 44,
              fontWeight: 400,
              margin: 0,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#E8EAF0",
            }}
          >
            More Projects
          </h2>
        </div>
        <span className="mono-font" style={{ fontSize: 11, color: "#3D4A6A" }}>
          2022 — 2024
        </span>
      </div>

      <div
        className="projects-grid-mobile"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 16,
        }}
      >
        {projects.map((p) => (
          <div
            key={p.title}
            className="bento-card lift"
            style={{
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {/* Graphic area */}
            <div
              style={{
                background: p.imgBg,
                height: 180,
                position: "relative",
                borderBottom: "1px solid #1C2540",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px 40px",
              }}
            >
              {p.graphic}
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  padding: "4px 10px",
                  borderRadius: 100,
                  background: `${p.color}18`,
                  border: `1px solid ${p.color}33`,
                  fontSize: 9,
                  color: p.color,
                  fontFamily: "JetBrains Mono, monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {p.impact}
              </div>
            </div>

            {/* Card body */}
            <div style={{ padding: "24px 28px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 8,
                }}
              >
                <div>
                  <div
                    className="mono-font"
                    style={{
                      fontSize: 9,
                      color: "#4A5570",
                      marginBottom: 4,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {p.category}
                  </div>
                  <div
                    className="projects-title-mobile"
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#E8EAF0",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {p.title}
                  </div>
                </div>
                <span
                  className="mono-font"
                  style={{ fontSize: 10, color: "#3D4A6A" }}
                >
                  {p.year}
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "#6B7A99",
                  margin: "8px 0 16px",
                  lineHeight: 1.6,
                }}
              >
                {p.desc}
              </p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="tag"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid #1C2540",
                      color: "#6B7A99",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Footer ─────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1C2540",
        background: "#060912",
        paddingTop: "80px",
        paddingBottom: "40px",
      }}
    >
      <div
        className="container footer-grid-mobile"
        style={{
          paddingTop: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 64,
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "linear-gradient(135deg, #4F8EF7, #00D4AA)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                className="mono-font"
                style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}
              >
                BK
              </span>
            </div>
            <span style={{ fontWeight: 600, fontSize: 15, color: "#E8EAF0" }}>
              Billy Kadyamatimba
            </span>
          </div>
          <p
            style={{
              fontSize: 13,
              color: "#6B7A99",
              lineHeight: 1.7,
              margin: 0,
              maxWidth: 280,
            }}
          >
            Product Designer crafting digital products that work for humans
            first — especially in emerging markets.
          </p>
          <div
            className="tag"
            style={{
              marginTop: 20,
              background: "rgba(0,212,170,0.08)",
              border: "1px solid rgba(0,212,170,0.2)",
              color: "#00D4AA",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#00D4AA",
                display: "inline-block",
              }}
            />
            Open to work · Remote-first
          </div>
        </div>

        {/* Links */}
        <div>
          <div className="section-label" style={{ marginBottom: 20 }}>
            Navigation
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Featured Case Study",
              "Selected Work",
              "Design Process",
              "Resume (PDF)",
              "About",
            ].map((l) => (
              <a
                key={l}
                href="#"
                className="link-underline"
                style={{
                  fontSize: 13,
                  color: "#6B7A99",
                  textDecoration: "none",
                  transition: "color 0.15s",
                  display: "inline-block",
                  width: "fit-content",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#E8EAF0")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#6B7A99")
                }
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="section-label" style={{ marginBottom: 20 }}>
            Get in Touch
          </div>
          <a
            href="mailto:billy@kadyamatimba.com"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 14,
              color: "#4F8EF7",
              textDecoration: "none",
              marginBottom: 20,
              fontWeight: 500,
            }}
          >
            <Mail size={16} />
            billy@kadyamatimba.com
          </a>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { icon: <Linkedin size={18} />, label: "LinkedIn" },
              { icon: <Github size={18} />, label: "GitHub" },
              { icon: <Figma size={18} />, label: "Figma" },
            ].map(({ icon, label }) => (
              <a
                key={label}
                href="#"
                title={label}
                style={{
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 10,
                  background: "#0F1525",
                  border: "1px solid #1C2540",
                  color: "#6B7A99",
                  textDecoration: "none",
                  transition: "border-color 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "#4F8EF7"
                  ;(e.currentTarget as HTMLElement).style.color = "#4F8EF7"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "#1C2540"
                  ;(e.currentTarget as HTMLElement).style.color = "#6B7A99"
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="container footer-bottom-mobile"
        style={{
          borderTop: "1px solid #1C2540",
          paddingTop: "20px",
          maxWidth: 1440,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="mono-font" style={{ fontSize: 10, color: "#3D4A6A" }}>
          © 2026 Billy Kadyamatimba · Designed in Figma, built in React
        </span>
        <span className="mono-font" style={{ fontSize: 10, color: "#3D4A6A" }}>
          Portfolio v2.4 · Last updated Aug 2026
        </span>
      </div>
    </footer>
  )
}

/* ─── App root ───────────────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{ background: "#080C18" }}>
      <Nav />
      <Hero />
      <CaseStudy />
      <ProjectsGrid />
      <Footer />
    </div>
  )
}
