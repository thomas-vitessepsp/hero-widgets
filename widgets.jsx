/* Vitesse — live fund-event widgets that rise from the tablet.
   Styled against the Vitesse design tokens + the portal StatusBadge spec.
   Exposes WidgetCard, ICONS and EVENT_POOL on window. */

/* ---- Duotone brand icons (purple + light-orange, thin stroke) ---- */
const ICONS = {
  doc: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M12 12.5l-1.6 2.5h2.4L11.2 18" stroke="#FD9352" />
    </svg>
  ),
  send: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h12" />
      <path d="M13 6l6 6-6 6" stroke="#FD9352" />
    </svg>
  ),
  card: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12" rx="2.5" />
      <path d="M3 10h18" stroke="#FD9352" />
      <path d="M7 14.5h3" stroke="#FD9352" />
    </svg>
  ),
  fx: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8h12l-3-3" />
      <path d="M20 16H8l3 3" stroke="#FD9352" />
    </svg>
  ),
  in: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v9" />
      <path d="M8 9.5l4 4 4-4" stroke="#FD9352" />
      <path d="M5 19h14" />
    </svg>
  ),
  recon: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#831FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 11a8 8 0 0 0-14-4M4 13a8 8 0 0 0 14 4" />
      <path d="M6 3v4h4" stroke="#FD9352" />
      <path d="M18 21v-4h-4" stroke="#FD9352" />
    </svg>
  ),
};

const BADGE = {
  success: { bg: "rgba(31,138,91,.10)",  fg: "#1F8A5B", dot: "#1F8A5B" },
  info:    { bg: "rgba(46,91,255,.08)",  fg: "#2E5BFF", dot: "#2E5BFF" },
  warn:    { bg: "rgba(253,147,82,.16)", fg: "#B65A1E", dot: "#FD9352" },
  purple:  { bg: "rgba(131,31,191,.10)", fg: "#831FBF", dot: "#831FBF" },
  neutral: { bg: "rgba(10,10,10,.05)",   fg: "#6B6470", dot: "#9A929E" },
};

/* A rolling feed of real-time fund events, in Vitesse's voice. */
const EVENT_POOL = [
  { icon: "send",  amt: "£12,400.00", badge: ["Paid", "success"],          desc: "Claimant payout · London" },
  { icon: "in",    amt: "$48,900.00", badge: ["Funds received", "info"],   desc: "Cash call · Program A" },
  { icon: "fx",    amt: "€3,120.00",  badge: ["FX converted", "purple"],   desc: "GBP → EUR · same-day" },
  { icon: "doc",   amt: "£472.00",    badge: ["Dispute won", "success"],   desc: "Product not received" },
  { icon: "card",  amt: "$8,250.00",  badge: ["Cleared", "info"],          desc: "Supplier · pay-to-card" },
  { icon: "send",  amt: "kr 5,200.00",badge: ["Paid", "success"],          desc: "Claimant payout · Oslo" },
  { icon: "recon", amt: "£9,480.00",  badge: ["Reconciled", "purple"],     desc: "Loss fund · bordereau" },
  { icon: "doc",   amt: "£231.00",    badge: ["Auto-submitting", "warn"],  desc: "Product unacceptable" },
  { icon: "in",    amt: "€22,150.00", badge: ["Funds received", "info"],   desc: "Premium · captive route" },
  { icon: "send",  amt: "$1,940.00",  badge: ["Paid", "success"],          desc: "Claimant payout · Austin" },
  { icon: "fx",    amt: "₹84,000.00", badge: ["FX converted", "purple"],   desc: "USD → INR · 25+ currencies" },
  { icon: "doc",   amt: "£64.00",     badge: ["Dispute won", "success"],   desc: "Credit not processed" },
  { icon: "card",  amt: "€640.00",    badge: ["Cleared", "info"],          desc: "eCheck · supplier" },
  { icon: "recon", amt: "£3,025.00",  badge: ["Reconciled", "purple"],     desc: "Delegated authority" },
  { icon: "send",  amt: "$15,900.00", badge: ["Paid", "success"],          desc: "Claimant payout · Toronto" },
  { icon: "doc",   amt: "£40.00",     badge: ["Dispute won", "success"],   desc: "Non-compliant" },
];

function WidgetCard({ data, width }) {
  const b = BADGE[data.badge[1]] || BADGE.neutral;
  return (
    <div
      style={{
        width,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "11px 14px",
        background: "#FFFFFF",
        border: "1px solid rgba(10,10,10,.07)",
        borderRadius: 13,
        boxShadow: "0 10px 26px -16px rgba(10,10,10,.40), 0 1px 0 rgba(255,255,255,.6) inset",
        fontFamily: "var(--font-body)",
        letterSpacing: "-.01em",
      }}
    >
      <div
        style={{
          flex: "none",
          width: 30,
          height: 30,
          display: "grid",
          placeItems: "center",
          borderRadius: 8,
          background: "rgba(131,31,191,.07)",
          border: "1px solid rgba(131,31,191,.10)",
        }}
      >
        {ICONS[data.icon]}
      </div>

      <span style={{ fontWeight: 700, fontSize: 15, color: "#0A0A0A", whiteSpace: "nowrap" }}>
        {data.amt}
      </span>

      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "3px 9px",
          borderRadius: 999,
          fontSize: 11.5,
          fontWeight: 600,
          color: b.fg,
          background: b.bg,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: b.dot }} />
        {data.badge[0]}
      </span>

      <span
        style={{
          marginLeft: "auto",
          paddingLeft: 14,
          borderLeft: "1px solid rgba(10,10,10,.08)",
          color: "#6B6470",
          fontSize: 13.5,
          width: "38%",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {data.desc}
      </span>
    </div>
  );
}

Object.assign(window, { ICONS, BADGE, EVENT_POOL, WidgetCard });
