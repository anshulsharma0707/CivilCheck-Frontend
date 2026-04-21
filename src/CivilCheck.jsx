import { useState } from "react";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const MOCK_PROPERTIES = [
  { id: 1, address: "Plot 45, Vaishali Nagar, Jaipur", khasra: "KH-2234", type: "Plot", city: "Jaipur", tehsil: "Sanganer", risk: "RED", caseExists: true, caseType: "Partition Dispute", caseNo: "CS-2019/447", court: "District Court Jaipur", status: "Active", seller: "Priya Sharma", price: 299, views: 142, sales: 18 },
  { id: 2, address: "Flat 302, Shyam Nagar, Jaipur", khasra: "SN-1190", type: "Residential", city: "Jaipur", tehsil: "Jaipur", risk: "AMBER", caseExists: true, caseType: "Title Dispute", caseNo: "CS-2017/112", court: "High Court Rajasthan", status: "Disposed", seller: "Ravi Gupta", price: 499, views: 89, sales: 11 },
  { id: 3, address: "Shop 7, MI Road Commercial, Jaipur", khasra: "MI-0045", type: "Commercial", city: "Jaipur", tehsil: "Jaipur", risk: "GREEN", caseExists: false, caseType: null, caseNo: null, court: null, status: null, seller: "Anita Verma", price: 199, views: 203, sales: 34 },
  { id: 4, address: "Agricultural Land, Chaksu, Jaipur", khasra: "AG-5567", type: "Agricultural", city: "Jaipur", tehsil: "Chaksu", risk: "RED", caseExists: true, caseType: "Loan Default", caseNo: "DRT-2022/88", court: "DRT Jaipur", status: "Active", seller: "Priya Sharma", price: 399, views: 67, sales: 7 },
];

const MOCK_SELLERS = [
  { id: 1, name: "Priya Sharma", profession: "Property Lawyer", badge: "Gold", rating: 4.7, accuracy: 96, listings: 24, earnings: 48200, status: "Active", kyc: "Approved", joinDate: "Jan 2026" },
  { id: 2, name: "Ravi Gupta", profession: "Civil Engineer", badge: "Silver", rating: 4.2, accuracy: 91, listings: 9, earnings: 12600, status: "Active", kyc: "Approved", joinDate: "Feb 2026" },
  { id: 3, name: "Anita Verma", profession: "Tehsil Expert", badge: "Bronze", rating: 4.0, accuracy: 88, listings: 4, earnings: 4800, status: "Pending", kyc: "Pending", joinDate: "Mar 2026" },
  { id: 4, name: "Sunil Tiwari", profession: "Property Lawyer", badge: "Platinum", rating: 4.9, accuracy: 99, listings: 58, earnings: 142000, status: "Active", kyc: "Approved", joinDate: "Dec 2025" },
];

const MOCK_PURCHASES = [
  { id: 1, property: "Plot 45, Vaishali Nagar, Jaipur", date: "Apr 18, 2026", amount: 299, risk: "RED", status: "Active Case" },
  { id: 2, property: "Shop 7, MI Road Commercial, Jaipur", date: "Apr 10, 2026", amount: 199, risk: "GREEN", status: "Clear" },
];

const RISK_COLORS = {
  RED: { bg: "#fff0f0", border: "#ff4444", text: "#cc0000", badge: "#ff4444", label: "HIGH RISK" },
  AMBER: { bg: "#fffbf0", border: "#ffaa00", text: "#cc7700", badge: "#ffaa00", label: "CAUTION" },
  GREEN: { bg: "#f0fff4", border: "#00bb55", text: "#008840", badge: "#00bb55", label: "CLEAR" },
};

// ─── THEME ────────────────────────────────────────────────────────────────────
const T = {
  bg: "#0d0f14",
  surface: "#161a22",
  card: "#1e2330",
  cardHover: "#252b3b",
  border: "#2a3148",
  accent: "#4f8ef7",
  accentSoft: "#1a2a4a",
  gold: "#f5c842",
  text: "#e8ecf4",
  muted: "#7a8499",
  success: "#22c55e",
  danger: "#ef4444",
  warn: "#f59e0b",
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${T.bg}; color: ${T.text}; }
  ::-webkit-scrollbar { width: 4px; } 
  ::-webkit-scrollbar-track { background: ${T.bg}; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }
  input, select, textarea { font-family: 'DM Sans', sans-serif; }
  button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
  .fade-in { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
`;

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const Badge = ({ risk }) => {
  const c = RISK_COLORS[risk];
  return (
    <span style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>
      {c.label}
    </span>
  );
};

const MethodBadge = ({ method }) => {
  const colors = { GET: "#22c55e", POST: "#4f8ef7", DELETE: "#ef4444", PATCH: "#f59e0b" };
  return (
    <span style={{ background: colors[method] + "22", border: `1px solid ${colors[method]}55`, color: colors[method], borderRadius: 3, padding: "1px 7px", fontSize: 11, fontWeight: 700, minWidth: 50, display: "inline-block", textAlign: "center" }}>
      {method}
    </span>
  );
};

const StatCard = ({ label, value, sub, color = T.accent }) => (
  <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "20px 24px", flex: 1, minWidth: 140 }}>
    <div style={{ color: T.muted, fontSize: 12, fontWeight: 500, letterSpacing: 1, marginBottom: 8 }}>{label}</div>
    <div style={{ color, fontSize: 28, fontWeight: 700, fontFamily: "Syne" }}>{value}</div>
    {sub && <div style={{ color: T.muted, fontSize: 12, marginTop: 4 }}>{sub}</div>}
  </div>
);

const Btn = ({ children, onClick, variant = "primary", small, style: s = {} }) => {
  const base = { border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontSize: small ? 12 : 14, padding: small ? "6px 14px" : "10px 20px", ...s };
  const variants = {
    primary: { background: T.accent, color: "#fff" },
    ghost: { background: "transparent", color: T.accent, border: `1px solid ${T.accent}` },
    danger: { background: T.danger, color: "#fff" },
    success: { background: T.success, color: "#fff" },
    warn: { background: T.warn, color: "#000" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick}>{children}</button>;
};

// ─── PORTAL SELECTOR ─────────────────────────────────────────────────────────
const PortalSelector = ({ onSelect }) => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: T.bg, padding: 24 }}>
    <style>{globalStyle}</style>
    <div style={{ marginBottom: 48, textAlign: "center" }}>
      <div style={{ fontFamily: "Syne", fontSize: 42, fontWeight: 800, color: T.text, letterSpacing: -1 }}>
        Civil<span style={{ color: T.accent }}>Check</span>
      </div>
      <div style={{ color: T.muted, marginTop: 8, fontSize: 15 }}>India's First Three-Sided Property Verification Marketplace</div>
      <div style={{ width: 60, height: 3, background: T.accent, borderRadius: 2, margin: "16px auto 0" }} />
    </div>

    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", maxWidth: 780 }}>
      {[
        { role: "admin", icon: "⚙️", title: "Super Admin", desc: "Platform control, seller management, analytics & quality checks", color: T.gold },
        { role: "seller", icon: "📋", title: "Seller Panel", desc: "Upload listings, manage KYC, track earnings & settlements", color: T.accent },
        { role: "buyer", icon: "🔍", title: "Buyer App", desc: "Search properties, check cases, unlock reports & alerts", color: T.success },
      ].map(p => (
        <div key={p.role} onClick={() => onSelect(p.role)}
          style={{ background: T.card, border: `1.5px solid ${T.border}`, borderRadius: 16, padding: 28, width: 220, cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = p.color; e.currentTarget.style.transform = "translateY(-4px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "none"; }}
        >
          <div style={{ fontSize: 40, marginBottom: 14 }}>{p.icon}</div>
          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: p.color, marginBottom: 8 }}>{p.title}</div>
          <div style={{ color: T.muted, fontSize: 13, lineHeight: 1.5 }}>{p.desc}</div>
        </div>
      ))}
    </div>

    <div style={{ marginTop: 48, color: T.muted, fontSize: 12, textAlign: "center" }}>
      Zytexa Technology LLP © 2026 &nbsp;·&nbsp; Jaipur, India
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN PANEL
// ══════════════════════════════════════════════════════════════════════════════
const AdminPanel = ({ onBack }) => {
  const [tab, setTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "sellers", icon: "👥", label: "Sellers" },
    { id: "listings", icon: "🏠", label: "Listings" },
    { id: "payments", icon: "💳", label: "Payments" },
    { id: "spotcheck", icon: "🔍", label: "Spot Check" },
    { id: "endpoints", icon: "🔌", label: "API Endpoints" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg }}>
      <style>{globalStyle}</style>

      {/* Sidebar */}
      <div style={{ width: 220, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: T.text }}>Civil<span style={{ color: T.gold }}>Check</span></div>
          <div style={{ color: T.gold, fontSize: 11, fontWeight: 600, marginTop: 4, letterSpacing: 1 }}>SUPER ADMIN</div>
        </div>
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {navItems.map(n => (
            <div key={n.id} onClick={() => setTab(n.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 4, background: tab === n.id ? T.accentSoft : "transparent", color: tab === n.id ? T.accent : T.muted, fontWeight: tab === n.id ? 600 : 400, fontSize: 14, transition: "all 0.15s" }}>
              <span>{n.icon}</span>{n.label}
            </div>
          ))}
        </nav>
        <div style={{ padding: "16px 12px", borderTop: `1px solid ${T.border}` }}>
          <div onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, color: T.muted, cursor: "pointer", fontSize: 13, padding: "8px 12px", borderRadius: 8 }}>
            ← Back to Home
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto", padding: 28 }} className="fade-in">
        {tab === "dashboard" && <AdminDashboard />}
        {tab === "sellers" && <AdminSellers />}
        {tab === "listings" && <AdminListings />}
        {tab === "payments" && <AdminPayments />}
        {tab === "spotcheck" && <AdminSpotCheck />}
        {tab === "endpoints" && <AdminEndpoints />}
      </div>
    </div>
  );
};

const AdminDashboard = () => (
  <div>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Dashboard</div>
    <div style={{ color: T.muted, marginBottom: 24, fontSize: 14 }}>Platform overview — April 2026</div>

    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
      <StatCard label="TOTAL REVENUE" value="₹2,18,400" sub="+12% this week" color={T.gold} />
      <StatCard label="REPORTS SOLD" value="312" sub="This month" />
      <StatCard label="ACTIVE SELLERS" value="47" sub="3 pending KYC" color={T.success} />
      <StatCard label="REGISTERED BUYERS" value="1,240" sub="+89 this week" color={T.warn} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
      {/* Conversion Funnel */}
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Conversion Funnel</div>
        {[
          { label: "Free Case Check", value: 3840, pct: 100 },
          { label: "Saw Risk Badge", value: 2190, pct: 57 },
          { label: "Clicked Unlock", value: 740, pct: 19 },
          { label: "Completed Payment", value: 312, pct: 8 },
        ].map(f => (
          <div key={f.label} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
              <span>{f.label}</span>
              <span style={{ color: T.accent, fontWeight: 600 }}>{f.value.toLocaleString()} ({f.pct}%)</span>
            </div>
            <div style={{ height: 6, background: T.border, borderRadius: 3 }}>
              <div style={{ height: "100%", width: `${f.pct}%`, background: T.accent, borderRadius: 3 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Recent Activity</div>
        {[
          { time: "2 min ago", msg: "New seller KYC submitted — Anita Verma", color: T.warn },
          { time: "14 min ago", msg: "Report purchased — Plot 45 Vaishali Nagar (₹299)", color: T.success },
          { time: "1 hr ago", msg: "Spot-check flagged — Listing #47 suspicious docs", color: T.danger },
          { time: "3 hr ago", msg: "Weekly settlement initiated — ₹38,200 to 12 sellers", color: T.accent },
          { time: "5 hr ago", msg: "New special request — Agricultural land Chaksu", color: T.muted },
        ].map((a, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, marginTop: 5, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13 }}>{a.msg}</div>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Top Sellers */}
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Top Performing Sellers</div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${T.border}` }}>
            {["Seller", "Badge", "Listings", "Sales", "Accuracy", "Earnings"].map(h => (
              <th key={h} style={{ textAlign: "left", color: T.muted, fontWeight: 500, padding: "8px 0", fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_SELLERS.filter(s => s.status === "Active").map(s => (
            <tr key={s.id} style={{ borderBottom: `1px solid ${T.border}20` }}>
              <td style={{ padding: "10px 0" }}>{s.name}</td>
              <td><span style={{ color: s.badge === "Platinum" ? "#c084fc" : s.badge === "Gold" ? T.gold : s.badge === "Silver" ? "#94a3b8" : "#cd7c3e", fontWeight: 600, fontSize: 12 }}>{s.badge}</span></td>
              <td>{s.listings}</td>
              <td>{Math.round(s.earnings / 299)}</td>
              <td><span style={{ color: s.accuracy >= 95 ? T.success : s.accuracy >= 90 ? T.warn : T.danger }}>{s.accuracy}%</span></td>
              <td style={{ color: T.gold, fontWeight: 600 }}>₹{s.earnings.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminSellers = () => {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Active", "Pending", "Suspended"];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700 }}>Seller Management</div>
          <div style={{ color: T.muted, fontSize: 14, marginTop: 4 }}>Review KYC, assign badges, manage commissions</div>
        </div>
        <Btn>+ Invite Seller</Btn>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: "6px 16px", borderRadius: 6, border: `1px solid ${filter === f ? T.accent : T.border}`, background: filter === f ? T.accentSoft : "transparent", color: filter === f ? T.accent : T.muted, fontSize: 13, cursor: "pointer" }}>
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {MOCK_SELLERS.filter(s => filter === "All" || s.status === filter).map(s => (
          <div key={s.id} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "18px 24px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: T.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne", fontWeight: 700, color: T.accent, fontSize: 18 }}>
              {s.name[0]}
            </div>
            <div style={{ flex: 2, minWidth: 140 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>
              <div style={{ color: T.muted, fontSize: 12, marginTop: 2 }}>{s.profession} · Joined {s.joinDate}</div>
            </div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ color: s.badge === "Platinum" ? "#c084fc" : s.badge === "Gold" ? T.gold : s.badge === "Silver" ? "#94a3b8" : "#cd7c3e", fontWeight: 700 }}>{s.badge}</div>
              <div style={{ color: T.muted, fontSize: 11 }}>Badge Level</div>
            </div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontWeight: 600 }}>{s.listings}</div>
              <div style={{ color: T.muted, fontSize: 11 }}>Listings</div>
            </div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontWeight: 600, color: s.accuracy >= 95 ? T.success : T.warn }}>{s.accuracy}%</div>
              <div style={{ color: T.muted, fontSize: 11 }}>Accuracy</div>
            </div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontWeight: 600, color: T.gold }}>₹{s.earnings.toLocaleString()}</div>
              <div style={{ color: T.muted, fontSize: 11 }}>Total Earned</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ padding: "3px 10px", borderRadius: 4, fontSize: 12, fontWeight: 600, background: s.kyc === "Approved" ? T.success + "22" : T.warn + "22", color: s.kyc === "Approved" ? T.success : T.warn, border: `1px solid ${s.kyc === "Approved" ? T.success : T.warn}55` }}>
                {s.kyc}
              </span>
              {s.status === "Pending" && <Btn small variant="success">Approve</Btn>}
              {s.status === "Active" && <Btn small variant="ghost">View</Btn>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminListings = () => (
  <div>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Property Listings</div>
    <div style={{ color: T.muted, marginBottom: 24, fontSize: 14 }}>Review, approve or remove listings</div>

    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="TOTAL LISTINGS" value="186" sub="12 pending review" />
      <StatCard label="APPROVED" value="171" color={T.success} />
      <StatCard label="PENDING" value="12" color={T.warn} />
      <StatCard label="REJECTED" value="3" color={T.danger} />
    </div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: T.surface }}>
            {["Property", "Type", "Seller", "Risk", "Price", "Views", "Sales", "Actions"].map(h => (
              <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: T.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_PROPERTIES.map((p, i) => (
            <tr key={p.id} style={{ borderTop: `1px solid ${T.border}`, background: i % 2 === 0 ? "transparent" : T.surface + "60" }}>
              <td style={{ padding: "12px 16px", maxWidth: 180 }}>
                <div style={{ fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.address}</div>
                <div style={{ color: T.muted, fontSize: 11, marginTop: 2 }}>Khasra: {p.khasra}</div>
              </td>
              <td style={{ padding: "12px 16px" }}><span style={{ color: T.muted, fontSize: 12 }}>{p.type}</span></td>
              <td style={{ padding: "12px 16px" }}>{p.seller}</td>
              <td style={{ padding: "12px 16px" }}><Badge risk={p.risk} /></td>
              <td style={{ padding: "12px 16px", color: T.gold, fontWeight: 600 }}>₹{p.price}</td>
              <td style={{ padding: "12px 16px" }}>{p.views}</td>
              <td style={{ padding: "12px 16px", color: T.success }}>{p.sales}</td>
              <td style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <Btn small variant="ghost">View</Btn>
                  <Btn small variant="danger">Remove</Btn>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminPayments = () => (
  <div>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Payment & Commissions</div>
    <div style={{ color: T.muted, marginBottom: 24, fontSize: 14 }}>Real-time GMV, settlements, refunds</div>

    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
      <StatCard label="TODAY'S REVENUE" value="₹4,182" sub="14 transactions" color={T.gold} />
      <StatCard label="THIS WEEK GMV" value="₹28,460" sub="+18% vs last week" />
      <StatCard label="PENDING SETTLEMENTS" value="₹14,200" sub="Next payout: Monday" color={T.warn} />
      <StatCard label="TOTAL GMV" value="₹2,18,400" sub="Since launch" color={T.success} />
    </div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24, marginBottom: 20 }}>
      <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Commission Split Preview</div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[
          { label: "Bronze/Silver Seller", buyer: 299, platform: "40%", seller: "60%", pAmt: 119.6, sAmt: 179.4 },
          { label: "Gold Seller", buyer: 299, platform: "35%", seller: "65%", pAmt: 104.65, sAmt: 194.35 },
          { label: "Platinum Seller", buyer: 299, platform: "30%", seller: "70%", pAmt: 89.7, sAmt: 209.3 },
        ].map(c => (
          <div key={c.label} style={{ flex: 1, minWidth: 180, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 12, color: T.muted, marginBottom: 10, fontWeight: 600 }}>{c.label}</div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>Buyer pays: <span style={{ color: T.accent, fontWeight: 700 }}>₹{c.buyer}</span></div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>Platform: <span style={{ color: T.warn, fontWeight: 700 }}>₹{c.pAmt} ({c.platform})</span></div>
            <div style={{ fontSize: 13 }}>Seller: <span style={{ color: T.success, fontWeight: 700 }}>₹{c.sAmt} ({c.seller})</span></div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700 }}>Recent Transactions</div>
        <Btn small>Initiate Settlement</Btn>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${T.border}` }}>
            {["Order ID", "Buyer", "Property", "Amount", "Platform", "Seller", "Status"].map(h => (
              <th key={h} style={{ padding: "8px 0", textAlign: "left", color: T.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { id: "ORD-4421", buyer: "Suresh K.", property: "Vaishali Nagar Plot", amt: 299, platform: 119.6, seller: 179.4, status: "Settled" },
            { id: "ORD-4420", buyer: "Meera P.", property: "MI Road Shop", amt: 199, platform: 79.6, seller: 119.4, status: "Pending" },
            { id: "ORD-4419", buyer: "NRI — Vinay J.", property: "Shyam Nagar Flat", amt: 499, platform: 174.65, seller: 324.35, status: "Settled" },
          ].map(t => (
            <tr key={t.id} style={{ borderBottom: `1px solid ${T.border}20`, padding: "8px 0" }}>
              <td style={{ padding: "10px 0", color: T.muted, fontSize: 12 }}>{t.id}</td>
              <td style={{ padding: "10px 0" }}>{t.buyer}</td>
              <td style={{ padding: "10px 0", color: T.muted }}>{t.property}</td>
              <td style={{ padding: "10px 0", fontWeight: 600 }}>₹{t.amt}</td>
              <td style={{ padding: "10px 0", color: T.warn }}>₹{t.platform}</td>
              <td style={{ padding: "10px 0", color: T.success }}>₹{t.seller}</td>
              <td style={{ padding: "10px 0" }}>
                <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, background: t.status === "Settled" ? T.success + "22" : T.warn + "22", color: t.status === "Settled" ? T.success : T.warn, border: `1px solid ${t.status === "Settled" ? T.success : T.warn}55` }}>
                  {t.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminSpotCheck = () => {
  const [selected, setSelected] = useState(null);
  const queue = [
    { id: 47, address: "Khasra 334, Mansarovar, Jaipur", seller: "New Seller X", flag: "Suspicious document", docs: 2, risk: "RED" },
    { id: 51, address: "Plot C-12, Pratap Nagar", seller: "Ravi Gupta", flag: "Auto-flagged (10% random)", docs: 3, risk: "AMBER" },
  ];

  return (
    <div>
      <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Spot-Check Queue</div>
      <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>10% of listings auto-flagged · Verify authenticity before approval</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          {queue.map(q => (
            <div key={q.id} onClick={() => setSelected(q)}
              style={{ background: q === selected ? T.accentSoft : T.card, border: `1.5px solid ${q === selected ? T.accent : T.border}`, borderRadius: 12, padding: 18, marginBottom: 12, cursor: "pointer", transition: "all 0.15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 600 }}>Listing #{q.id}</div>
                <Badge risk={q.risk} />
              </div>
              <div style={{ fontSize: 13, marginBottom: 4 }}>{q.address}</div>
              <div style={{ fontSize: 12, color: T.muted, marginBottom: 8 }}>Seller: {q.seller} · {q.docs} docs</div>
              <div style={{ fontSize: 12, background: T.danger + "22", color: T.danger, border: `1px solid ${T.danger}44`, borderRadius: 4, padding: "4px 10px", display: "inline-block" }}>
                ⚠ {q.flag}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
          {selected ? (
            <>
              <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Review: Listing #{selected.id}</div>
              <div style={{ fontSize: 13, marginBottom: 12 }}><span style={{ color: T.muted }}>Property:</span> {selected.address}</div>
              <div style={{ fontSize: 13, marginBottom: 12 }}><span style={{ color: T.muted }}>Seller:</span> {selected.seller}</div>
              <div style={{ fontSize: 13, marginBottom: 20 }}><span style={{ color: T.muted }}>Flag reason:</span> <span style={{ color: T.danger }}>{selected.flag}</span></div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, color: T.muted, marginBottom: 8, fontWeight: 600 }}>UPLOADED DOCUMENTS</div>
                {[1, 2].map(d => (
                  <div key={d} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 14px", marginBottom: 8, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                    <span>document_{d}.pdf</span>
                    <span style={{ color: T.accent, cursor: "pointer" }}>View</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <Btn variant="success">✓ Approve Listing</Btn>
                <Btn variant="danger">✗ Reject & Suspend</Btn>
                <Btn variant="ghost">Skip</Btn>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", color: T.muted, marginTop: 60 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>👈</div>
              <div>Select a listing to review</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AdminEndpoints = () => {
  const sections = [
    { label: "AUTH & COMMON", role: "Common", count: 7, endpoints: [
      { m: "POST", path: "/api/auth/send-otp", desc: "Mobile number par OTP bhejo (buyers + sellers)", role: "public" },
      { m: "POST", path: "/api/auth/verify-otp", desc: "OTP verify karo — JWT token milega", role: "public" },
      { m: "POST", path: "/api/auth/google", desc: "Google SSO login (mobile app)", role: "public" },
      { m: "GET", path: "/api/auth/me", desc: "Current logged-in user ki profile fetch karo", role: "buyer" },
      { m: "POST", path: "/api/auth/logout", desc: "Session invalidate karo", role: "buyer" },
      { m: "POST", path: "/api/uploads/document", desc: "Cloudinary par document upload karo (seller KYC)", role: "seller" },
      { m: "POST", path: "/api/uploads/image", desc: "Property image upload karo", role: "seller" },
    ]},
    { label: "BUYER — SEARCH & DISCOVERY", role: "Buyer", count: 5, endpoints: [
      { m: "GET", path: "/api/properties/search", desc: "Properties search karo (query, city, tehsil, type, risk)", role: "public" },
      { m: "GET", path: "/api/properties/:id", desc: "Single property ka free preview (case exists + risk badge)", role: "public" },
      { m: "GET", path: "/api/properties/check", desc: 'Free "Case Exists? Yes/No" check — address ya khasra se', role: "public" },
      { m: "GET", path: "/api/properties/nearby", desc: "Map view ke liye nearby properties (lat/lng)", role: "public" },
      { m: "GET", path: "/api/properties/trending", desc: "Most viewed properties in buyer's city", role: "public" },
    ]},
    { label: "BUYER — PAYMENTS & REPORTS", role: "Buyer", count: 7, endpoints: [
      { m: "POST", path: "/api/payments/create-order", desc: "Razorpay order create karo report unlock ke liye", role: "buyer" },
      { m: "POST", path: "/api/payments/verify", desc: "Payment verify karo — report unlock trigger", role: "buyer" },
      { m: "GET", path: "/api/purchases", desc: "Buyer ke saare purchased reports list karo", role: "buyer" },
      { m: "GET", path: "/api/purchases/:id/report", desc: "Purchased report ka full detail fetch karo", role: "buyer" },
      { m: "GET", path: "/api/purchases/:id/certificate", desc: "PDF certificate download karo (Puppeteer generated)", role: "buyer" },
      { m: "POST", path: "/api/purchases/:id/flag", desc: "Report outdated/incorrect flag karo admin ke liye", role: "buyer" },
      { m: "POST", path: "/api/purchases/:id/review", desc: "Report ko rating aur review do", role: "buyer" },
    ]},
    { label: "BUYER — ALERTS & SPECIAL REQUEST", role: "Buyer", count: 7, endpoints: [
      { m: "POST", path: "/api/alerts/subscribe", desc: "Kisi property ke case update ke liye subscribe karo", role: "buyer" },
      { m: "GET", path: "/api/alerts", desc: "Buyer ke active alert subscriptions list karo", role: "buyer" },
      { m: "DELETE", path: "/api/alerts/:id", desc: "Alert subscription cancel karo", role: "buyer" },
      { m: "GET", path: "/api/alerts/history", desc: "Past alert notifications history", role: "buyer" },
      { m: "POST", path: "/api/special-requests", desc: "Custom property research request submit karo + advance pay", role: "buyer" },
      { m: "GET", path: "/api/special-requests", desc: "Buyer ke saare special requests aur unka status", role: "buyer" },
      { m: "GET", path: "/api/special-requests/:id", desc: "Single special request ka detail aur progress", role: "buyer" },
    ]},
    { label: "SELLER", role: "Seller", count: 8, endpoints: [
      { m: "POST", path: "/api/seller/register", desc: "Seller registration — profession, KYC details", role: "seller" },
      { m: "POST", path: "/api/seller/kyc", desc: "Aadhaar + Bar Council docs upload for KYC", role: "seller" },
      { m: "GET", path: "/api/seller/dashboard", desc: "Earnings, listings, settlement summary", role: "seller" },
      { m: "POST", path: "/api/seller/listings", desc: "New property listing create karo", role: "seller" },
      { m: "GET", path: "/api/seller/listings", desc: "Seller ke saare listings with status", role: "seller" },
      { m: "PATCH", path: "/api/seller/listings/:id", desc: "Listing update karo (case status change, etc)", role: "seller" },
      { m: "DELETE", path: "/api/seller/listings/:id", desc: "Listing remove karo", role: "seller" },
      { m: "GET", path: "/api/seller/earnings", desc: "Weekly earnings aur settlement history", role: "seller" },
    ]},
    { label: "ADMIN", role: "Admin", count: 6, endpoints: [
      { m: "GET", path: "/api/admin/sellers", desc: "All sellers list with KYC status", role: "admin" },
      { m: "PATCH", path: "/api/admin/sellers/:id/kyc", desc: "KYC approve or reject karo", role: "admin" },
      { m: "GET", path: "/api/admin/listings", desc: "All listings — pending review queue", role: "admin" },
      { m: "PATCH", path: "/api/admin/listings/:id", desc: "Listing approve / reject / remove", role: "admin" },
      { m: "GET", path: "/api/admin/analytics", desc: "Platform-wide revenue, users, conversion stats", role: "admin" },
      { m: "POST", path: "/api/admin/settlements/initiate", desc: "Weekly seller payment settlement trigger", role: "admin" },
    ]},
  ];

  const roleColors = { public: "#22c55e", buyer: "#4f8ef7", seller: "#f59e0b", admin: "#c084fc" };
  const [open, setOpen] = useState("AUTH & COMMON");

  return (
    <div>
      <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>API Endpoints</div>
      <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Complete endpoint reference for all three roles</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {sections.map(s => (
          <div key={s.label} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
            <div onClick={() => setOpen(open === s.label ? null : s.label)}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", cursor: "pointer", borderBottom: open === s.label ? `1px solid ${T.border}` : "none" }}>
              <span style={{ background: roleColors[s.role.toLowerCase()] + "22", border: `1px solid ${roleColors[s.role.toLowerCase()]}55`, color: roleColors[s.role.toLowerCase()], borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{s.role}</span>
              <span style={{ fontFamily: "Syne", fontWeight: 700, flex: 1 }}>{s.label}</span>
              <span style={{ color: T.muted, fontSize: 12 }}>{s.count} endpoints</span>
              <span style={{ color: T.muted }}>{open === s.label ? "▲" : "▼"}</span>
            </div>
            {open === s.label && (
              <div>
                {s.endpoints.map((e, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 20px", borderBottom: i < s.endpoints.length - 1 ? `1px solid ${T.border}20` : "none", flexWrap: "wrap" }}>
                    <MethodBadge method={e.m} />
                    <code style={{ background: T.surface, padding: "3px 8px", borderRadius: 4, fontSize: 12, color: T.text, flex: 2, minWidth: 200, fontFamily: "monospace" }}>{e.path}</code>
                    <span style={{ flex: 3, fontSize: 13, color: T.muted, minWidth: 200 }}>{e.desc}</span>
                    <span style={{ background: roleColors[e.role] + "22", border: `1px solid ${roleColors[e.role]}55`, color: roleColors[e.role], borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{e.role}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SELLER PANEL
// ══════════════════════════════════════════════════════════════════════════════
const SellerPanel = ({ onBack }) => {
  const [tab, setTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "listings", icon: "🏠", label: "My Listings" },
    { id: "new", icon: "➕", label: "New Listing" },
    { id: "earnings", icon: "💰", label: "Earnings" },
    { id: "profile", icon: "👤", label: "Profile & KYC" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg }}>
      <style>{globalStyle}</style>

      {/* Sidebar */}
      <div style={{ width: 220, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: T.text }}>Civil<span style={{ color: T.accent }}>Check</span></div>
          <div style={{ color: T.accent, fontSize: 11, fontWeight: 600, marginTop: 4, letterSpacing: 1 }}>SELLER PANEL</div>
        </div>
        <div style={{ padding: "12px 20px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Priya Sharma</div>
          <div style={{ fontSize: 12, color: T.muted }}>Property Lawyer</div>
          <div style={{ marginTop: 6 }}>
            <span style={{ background: T.gold + "22", border: `1px solid ${T.gold}55`, color: T.gold, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>GOLD</span>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {navItems.map(n => (
            <div key={n.id} onClick={() => setTab(n.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 4, background: tab === n.id ? T.accentSoft : "transparent", color: tab === n.id ? T.accent : T.muted, fontWeight: tab === n.id ? 600 : 400, fontSize: 14, transition: "all 0.15s" }}>
              <span>{n.icon}</span>{n.label}
            </div>
          ))}
        </nav>
        <div style={{ padding: "16px 12px", borderTop: `1px solid ${T.border}` }}>
          <div onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, color: T.muted, cursor: "pointer", fontSize: 13, padding: "8px 12px", borderRadius: 8 }}>
            ← Back to Home
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto", padding: 28 }} className="fade-in">
        {tab === "dashboard" && <SellerDashboard />}
        {tab === "listings" && <SellerListings />}
        {tab === "new" && <SellerNewListing />}
        {tab === "earnings" && <SellerEarnings />}
        {tab === "profile" && <SellerProfile />}
      </div>
    </div>
  );
};

const SellerDashboard = () => (
  <div>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Welcome, Priya 👋</div>
    <div style={{ color: T.muted, marginBottom: 24, fontSize: 14 }}>Your seller overview — April 2026</div>

    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
      <StatCard label="THIS MONTH" value="₹8,400" sub="+3 listings sold" color={T.gold} />
      <StatCard label="PENDING PAYOUT" value="₹3,580" sub="Payout: Monday" color={T.warn} />
      <StatCard label="ACTIVE LISTINGS" value="24" sub="2 pending review" />
      <StatCard label="AVG RATING" value="4.7 ★" sub="96% accuracy" color={T.success} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
      {/* Listing performance */}
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Top Listings This Week</div>
        {MOCK_PROPERTIES.filter(p => p.seller === "Priya Sharma").map(p => (
          <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${T.border}30` }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.address}</div>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{p.views} views · {p.sales} sales</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <Badge risk={p.risk} />
              <div style={{ color: T.gold, fontWeight: 600, fontSize: 13, marginTop: 4 }}>₹{(p.sales * p.price * 0.6).toFixed(0)}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Badge progress */}
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 4 }}>Badge Progress</div>
        <div style={{ color: T.muted, fontSize: 12, marginBottom: 20 }}>Gold → Platinum requires 50 listings</div>

        {[
          { label: "Listings", value: 24, target: 50, unit: "" },
          { label: "Rating", value: 4.7, target: 4.8, unit: "/ 5.0" },
          { label: "Accuracy", value: 96, target: 98, unit: "%" },
        ].map(item => (
          <div key={item.label} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span>{item.label}</span>
              <span style={{ color: T.accent }}>{item.value}{item.unit} / {item.target}{item.unit}</span>
            </div>
            <div style={{ height: 6, background: T.border, borderRadius: 3 }}>
              <div style={{ height: "100%", width: `${Math.min((item.value / item.target) * 100, 100)}%`, background: T.gold, borderRadius: 3 }} />
            </div>
          </div>
        ))}

        <div style={{ background: T.accentSoft, border: `1px solid ${T.accent}44`, borderRadius: 8, padding: 12, marginTop: 12, fontSize: 13, color: T.accent }}>
          💡 26 more listings needed for Platinum (70% commission)
        </div>
      </div>
    </div>
  </div>
);

const SellerListings = () => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
      <div>
        <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700 }}>My Listings</div>
        <div style={{ color: T.muted, fontSize: 14, marginTop: 4 }}>Manage your property verification reports</div>
      </div>
      <Btn>+ New Listing</Btn>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {MOCK_PROPERTIES.map(p => (
        <div key={p.id} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "18px 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 3, minWidth: 200 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{p.address}</div>
                <Badge risk={p.risk} />
              </div>
              <div style={{ display: "flex", gap: 16, fontSize: 12, color: T.muted }}>
                <span>Khasra: {p.khasra}</span>
                <span>{p.type}</span>
                <span>{p.city}, {p.tehsil}</span>
              </div>
              {p.caseExists && (
                <div style={{ marginTop: 8, fontSize: 12, color: T.danger }}>
                  ⚖ {p.caseType} · Case #{p.caseNo} · {p.status}
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{p.views}</div>
                <div style={{ fontSize: 11, color: T.muted }}>Views</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: T.success }}>{p.sales}</div>
                <div style={{ fontSize: 11, color: T.muted }}>Sales</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: T.gold }}>₹{(p.sales * p.price * 0.6).toFixed(0)}</div>
                <div style={{ fontSize: 11, color: T.muted }}>Earned</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small variant="ghost">Edit</Btn>
                <Btn small variant="danger">Delete</Btn>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SellerNewListing = () => {
  const [caseExists, setCaseExists] = useState("yes");

  return (
    <div style={{ maxWidth: 680 }}>
      <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Create New Listing</div>
      <div style={{ color: T.muted, fontSize: 14, marginBottom: 28 }}>Upload verified property research to earn commission</div>

      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: 28 }}>
        {/* Property Details */}
        <div style={{ fontSize: 12, color: T.accent, fontWeight: 700, letterSpacing: 1, marginBottom: 16 }}>PROPERTY DETAILS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          {[
            { label: "Property Address*", ph: "Full address with pincode" },
            { label: "Survey / Khasra Number*", ph: "e.g. KH-2234 or SN-1190" },
          ].map(f => (
            <div key={f.label}>
              <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>{f.label}</label>
              <input placeholder={f.ph} style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }} />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Property Type*", opts: ["Residential", "Commercial", "Agricultural", "Plot"] },
            { label: "City*", opts: ["Jaipur", "Jodhpur", "Kota", "Udaipur"] },
            { label: "Tehsil*", opts: ["Jaipur", "Sanganer", "Chaksu", "Amber"] },
          ].map(f => (
            <div key={f.label}>
              <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>{f.label}</label>
              <select style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }}>
                {f.opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        {/* Case Information */}
        <div style={{ fontSize: 12, color: T.accent, fontWeight: 700, letterSpacing: 1, marginBottom: 16, paddingTop: 16, borderTop: `1px solid ${T.border}` }}>CASE INFORMATION</div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 8, fontWeight: 500 }}>Case Exists?*</label>
          <div style={{ display: "flex", gap: 10 }}>
            {["yes", "no"].map(v => (
              <div key={v} onClick={() => setCaseExists(v)}
                style={{ flex: 1, textAlign: "center", padding: "12px", border: `2px solid ${caseExists === v ? (v === "yes" ? T.danger : T.success) : T.border}`, borderRadius: 8, cursor: "pointer", background: caseExists === v ? (v === "yes" ? T.danger + "11" : T.success + "11") : "transparent", fontWeight: 600, color: caseExists === v ? (v === "yes" ? T.danger : T.success) : T.muted, transition: "all 0.15s" }}>
                {v === "yes" ? "⚠ YES - Case Found" : "✓ NO - Clean Title"}
              </div>
            ))}
          </div>
        </div>

        {caseExists === "yes" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {[
              { label: "Case Number*", ph: "e.g. CS-2019/447" },
              { label: "Court Name*", ph: "e.g. District Court Jaipur" },
              { label: "Parties Involved", ph: "Plaintiff vs Defendant (no Aadhaar)" },
              { label: "Lender Name (if loan)", ph: "Bank / NBFC name" },
            ].map(f => (
              <div key={f.label}>
                <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>{f.label}</label>
                <input placeholder={f.ph} style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }} />
              </div>
            ))}
            <div>
              <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Case Type*</label>
              <select style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }}>
                {["Partition Dispute", "Title Dispute", "Loan Default", "Other"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Case Status*</label>
              <select style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }}>
                {["Active", "Disposed", "Stayed"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Documents & Pricing */}
        <div style={{ fontSize: 12, color: T.accent, fontWeight: 700, letterSpacing: 1, marginBottom: 16, paddingTop: 16, borderTop: `1px solid ${T.border}` }}>DOCUMENTS & PRICING</div>

        <div style={{ border: `2px dashed ${T.border}`, borderRadius: 10, padding: 24, textAlign: "center", marginBottom: 16, cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = T.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
          <div style={{ fontSize: 24, marginBottom: 8 }}>📎</div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Upload Supporting Documents</div>
          <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>Court order, tehsil record, encumbrance certificate · Min 1 required</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Listing Price (₹)*</label>
            <input type="number" placeholder="99 – 4999" style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Research Date*</label>
            <input type="date" style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }} />
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Expert Notes (Optional)</label>
          <textarea rows={3} placeholder="Your professional summary for the buyer..." style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none", resize: "vertical" }} />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <Btn>Submit for Review</Btn>
          <Btn variant="ghost">Save Draft</Btn>
        </div>
      </div>
    </div>
  );
};

const SellerEarnings = () => (
  <div>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Earnings & Settlement</div>
    <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Weekly payouts every Monday</div>

    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
      <StatCard label="LIFETIME EARNINGS" value="₹48,200" color={T.gold} />
      <StatCard label="THIS MONTH" value="₹8,400" sub="28 report sales" />
      <StatCard label="PENDING PAYOUT" value="₹3,580" sub="Next: Mon Apr 22" color={T.warn} />
      <StatCard label="COMMISSION RATE" value="65%" sub="Gold Badge" color={T.success} />
    </div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700 }}>Settlement History</div>
        <Btn small variant="ghost">Download Statement</Btn>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${T.border}` }}>
            {["Date", "Reports Sold", "Gross", "TDS", "Net Paid", "Bank Ref", "Status"].map(h => (
              <th key={h} style={{ padding: "8px 0", textAlign: "left", color: T.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { date: "Apr 14, 2026", count: 9, gross: 3420, tds: 0, net: 3420, ref: "NEFT240414", status: "Paid" },
            { date: "Apr 7, 2026", count: 11, gross: 4180, tds: 0, net: 4180, ref: "NEFT240407", status: "Paid" },
            { date: "Mar 31, 2026", count: 8, gross: 2800, tds: 0, net: 2800, ref: "NEFT240331", status: "Paid" },
          ].map(s => (
            <tr key={s.date} style={{ borderBottom: `1px solid ${T.border}20` }}>
              <td style={{ padding: "10px 0" }}>{s.date}</td>
              <td style={{ padding: "10px 0" }}>{s.count}</td>
              <td style={{ padding: "10px 0" }}>₹{s.gross.toLocaleString()}</td>
              <td style={{ padding: "10px 0", color: T.muted }}>₹{s.tds}</td>
              <td style={{ padding: "10px 0", color: T.gold, fontWeight: 600 }}>₹{s.net.toLocaleString()}</td>
              <td style={{ padding: "10px 0", color: T.muted, fontSize: 12 }}>{s.ref}</td>
              <td style={{ padding: "10px 0" }}>
                <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, background: T.success + "22", color: T.success, border: `1px solid ${T.success}55` }}>{s.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const SellerProfile = () => (
  <div style={{ maxWidth: 600 }}>
    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Profile & KYC</div>
    <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Your verified identity & professional credentials</div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: 28, marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne", fontSize: 28, fontWeight: 700, color: T.accent }}>P</div>
        <div>
          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20 }}>Priya Sharma</div>
          <div style={{ color: T.muted, fontSize: 14 }}>Property Lawyer · Bar Council No. RJ/2018/4421</div>
          <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
            <span style={{ background: T.gold + "22", border: `1px solid ${T.gold}55`, color: T.gold, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>GOLD SELLER</span>
            <span style={{ background: T.success + "22", border: `1px solid ${T.success}55`, color: T.success, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>KYC VERIFIED</span>
          </div>
        </div>
      </div>

      {[
        { label: "Mobile Number", value: "+91 98765 43210", verified: true },
        { label: "Email", value: "priya.sharma@example.com", verified: true },
        { label: "Bank Account", value: "HDFC ****4421", verified: true },
        { label: "IFSC Code", value: "HDFC0001234", verified: true },
      ].map(f => (
        <div key={f.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${T.border}30` }}>
          <span style={{ color: T.muted, fontSize: 13 }}>{f.label}</span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 14 }}>{f.value}</span>
            {f.verified && <span style={{ color: T.success, fontSize: 11 }}>✓ Verified</span>}
          </div>
        </div>
      ))}
    </div>

    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: 28 }}>
      <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>KYC Documents</div>
      {[
        { name: "Aadhaar Card", status: "Verified", icon: "🪪" },
        { name: "Bar Council Certificate", status: "Verified", icon: "📜" },
        { name: "Selfie Photo", status: "Verified", icon: "🤳" },
        { name: "Platform T&C Agreement", status: "Signed", icon: "✍️" },
      ].map(d => (
        <div key={d.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${T.border}30` }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>{d.icon}</span>
            <span style={{ fontSize: 14 }}>{d.name}</span>
          </div>
          <span style={{ background: T.success + "22", border: `1px solid ${T.success}55`, color: T.success, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{d.status}</span>
        </div>
      ))}
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
// BUYER APP
// ══════════════════════════════════════════════════════════════════════════════
const BuyerApp = ({ onBack }) => {
  const [tab, setTab] = useState("search");
  const [checkResult, setCheckResult] = useState(null);
  const [checkQuery, setCheckQuery] = useState("");
  const [checking, setChecking] = useState(false);
  const [unlocked, setUnlocked] = useState([]);

  const doCheck = () => {
    if (!checkQuery.trim()) return;
    setChecking(true);
    setTimeout(() => {
      const found = MOCK_PROPERTIES.find(p =>
        p.address.toLowerCase().includes(checkQuery.toLowerCase()) ||
        p.khasra.toLowerCase().includes(checkQuery.toLowerCase())
      );
      setCheckResult(found || "notfound");
      setChecking(false);
    }, 1200);
  };

  const navItems = [
    { id: "search", icon: "🔍", label: "Search" },
    { id: "purchases", icon: "📂", label: "My Reports" },
    { id: "alerts", icon: "🔔", label: "Alerts" },
    { id: "special", icon: "⭐", label: "Custom Request" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg }}>
      <style>{globalStyle}</style>

      {/* Sidebar / nav */}
      <div style={{ width: 220, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: T.text }}>Civil<span style={{ color: T.success }}>Check</span></div>
          <div style={{ color: T.success, fontSize: 11, fontWeight: 600, marginTop: 4, letterSpacing: 1 }}>BUYER</div>
        </div>
        <div style={{ padding: "12px 20px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Suresh Kumar</div>
          <div style={{ fontSize: 12, color: T.muted }}>Jaipur · 2 reports bought</div>
        </div>
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {navItems.map(n => (
            <div key={n.id} onClick={() => setTab(n.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 4, background: tab === n.id ? "#0d2a1a" : "transparent", color: tab === n.id ? T.success : T.muted, fontWeight: tab === n.id ? 600 : 400, fontSize: 14, transition: "all 0.15s" }}>
              <span>{n.icon}</span>{n.label}
            </div>
          ))}
        </nav>
        <div style={{ padding: "16px 12px", borderTop: `1px solid ${T.border}` }}>
          <div onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, color: T.muted, cursor: "pointer", fontSize: 13, padding: "8px 12px", borderRadius: 8 }}>
            ← Back to Home
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto" }} className="fade-in">
        {tab === "search" && (
          <div>
            {/* Hero search */}
            <div style={{ background: `linear-gradient(135deg, #0a1a0f 0%, #0d1520 100%)`, padding: "48px 40px 36px", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ fontFamily: "Syne", fontSize: 30, fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>
                Property mein invest karne se<br />
                <span style={{ color: T.success }}>pehle check karo — sirf ₹99 se</span>
              </div>
              <div style={{ color: T.muted, marginBottom: 24, fontSize: 14 }}>Address ya Khasra number enter karo — FREE case check milega</div>

              <div style={{ display: "flex", gap: 10, maxWidth: 560 }}>
                <input
                  value={checkQuery}
                  onChange={e => { setCheckQuery(e.target.value); setCheckResult(null); }}
                  onKeyDown={e => e.key === "Enter" && doCheck()}
                  placeholder="Vaishali Nagar, Jaipur ya KH-2234..."
                  style={{ flex: 1, background: T.card, border: `1.5px solid ${T.border}`, borderRadius: 10, padding: "14px 16px", color: T.text, fontSize: 14, outline: "none" }}
                />
                <Btn onClick={doCheck} style={{ padding: "14px 24px", borderRadius: 10, background: T.success }}>
                  {checking ? "..." : "Check Free"}
                </Btn>
              </div>

              {/* Check result */}
              {checkResult && checkResult !== "notfound" && (
                <div style={{ marginTop: 20, background: T.card, border: `1.5px solid ${RISK_COLORS[checkResult.risk].border}`, borderRadius: 12, padding: 20, maxWidth: 560 }} className="fade-in">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{checkResult.address}</div>
                      <div style={{ fontSize: 12, color: T.muted }}>{checkResult.type} · {checkResult.city}</div>
                    </div>
                    <Badge risk={checkResult.risk} />
                  </div>
                  <div style={{ fontSize: 14, marginBottom: 16, color: checkResult.caseExists ? T.danger : T.success }}>
                    {checkResult.caseExists ? "⚠ Case Found in Database" : "✓ No Case Found in Database"}
                  </div>
                  {checkResult.caseExists && (
                    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: 12, marginBottom: 16 }}>
                      <div style={{ fontSize: 13, color: T.muted }}>Case Type: <span style={{ color: T.text }}>******* (locked)</span></div>
                      <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>Case Number: <span style={{ color: T.text }}>******* (locked)</span></div>
                      <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>Status: <span style={{ color: T.text }}>******* (locked)</span></div>
                    </div>
                  )}
                  {!unlocked.includes(checkResult.id) ? (
                    <Btn onClick={() => setUnlocked([...unlocked, checkResult.id])} style={{ background: T.accent }}>
                      🔓 Unlock Full Report — ₹{checkResult.price}
                    </Btn>
                  ) : (
                    <div>
                      <div style={{ background: T.success + "11", border: `1px solid ${T.success}44`, borderRadius: 8, padding: 12, marginBottom: 12 }}>
                        <div style={{ color: T.success, fontWeight: 600, fontSize: 13, marginBottom: 8 }}>✓ Report Unlocked</div>
                        <div style={{ fontSize: 13 }}>Case Type: <strong>{checkResult.caseType}</strong></div>
                        <div style={{ fontSize: 13, marginTop: 4 }}>Case No: <strong>{checkResult.caseNo}</strong></div>
                        <div style={{ fontSize: 13, marginTop: 4 }}>Court: <strong>{checkResult.court}</strong></div>
                        <div style={{ fontSize: 13, marginTop: 4 }}>Status: <strong style={{ color: checkResult.status === "Active" ? T.danger : T.warn }}>{checkResult.status}</strong></div>
                      </div>
                      <div style={{ display: "flex", gap: 10 }}>
                        <Btn small variant="success">📥 Download PDF</Btn>
                        <Btn small variant="ghost">🔔 Subscribe Alert ₹49/mo</Btn>
                      </div>
                    </div>
                  )}
                </div>
              )}
              {checkResult === "notfound" && (
                <div style={{ marginTop: 20, background: T.success + "11", border: `1px solid ${T.success}44`, borderRadius: 12, padding: 20, maxWidth: 560, fontSize: 14, color: T.success }} className="fade-in">
                  ✓ No case found in our database for "{checkQuery}".<br />
                  <span style={{ color: T.muted, fontSize: 12 }}>Note: Data may not be complete. Always do independent verification before buying.</span>
                </div>
              )}
            </div>

            {/* Property grid */}
            <div style={{ padding: "28px 40px" }}>
              <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, marginBottom: 6 }}>Latest Verified Reports</div>
              <div style={{ color: T.muted, fontSize: 13, marginBottom: 20 }}>Jaipur ke top properties — verified by local experts</div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {MOCK_PROPERTIES.map(p => {
                  const rc = RISK_COLORS[p.risk];
                  return (
                    <div key={p.id} style={{ background: T.card, border: `1.5px solid ${rc.border}33`, borderRadius: 14, padding: 20, transition: "all 0.2s", cursor: "pointer" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = rc.border; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = rc.border + "33"; e.currentTarget.style.transform = "none"; }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                        <span style={{ fontSize: 12, color: T.muted, background: T.surface, padding: "3px 8px", borderRadius: 4 }}>{p.type}</span>
                        <Badge risk={p.risk} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, lineHeight: 1.4 }}>{p.address}</div>
                      <div style={{ fontSize: 12, color: T.muted, marginBottom: 12 }}>{p.tehsil}, {p.city} · Khasra: {p.khasra}</div>

                      {p.caseExists ? (
                        <div style={{ fontSize: 12, color: rc.text, background: rc.bg, border: `1px solid ${rc.border}44`, borderRadius: 6, padding: "6px 10px", marginBottom: 14 }}>
                          ⚖ Case found — type hidden until purchased
                        </div>
                      ) : (
                        <div style={{ fontSize: 12, color: T.success, background: T.success + "11", border: `1px solid ${T.success}44`, borderRadius: 6, padding: "6px 10px", marginBottom: 14 }}>
                          ✓ No active case found
                        </div>
                      )}

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <span style={{ color: T.accent, fontWeight: 700, fontSize: 16 }}>₹{p.price}</span>
                          <span style={{ color: T.muted, fontSize: 12, marginLeft: 8 }}>{p.views} views</span>
                        </div>
                        <Btn small>Unlock Report</Btn>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === "purchases" && (
          <div style={{ padding: 40 }}>
            <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>My Reports</div>
            <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Lifetime access to all purchased reports</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {MOCK_PURCHASES.map(p => {
                const rc = RISK_COLORS[p.risk];
                return (
                  <div key={p.id} style={{ background: T.card, border: `1.5px solid ${rc.border}44`, borderRadius: 14, padding: "18px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{p.property}</div>
                        <div style={{ fontSize: 13, color: T.muted }}>Purchased {p.date} · ₹{p.amount}</div>
                      </div>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <Badge risk={p.risk} />
                        <Btn small variant="ghost">📥 Download PDF</Btn>
                        <Btn small variant="ghost">📤 Share</Btn>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "alerts" && (
          <div style={{ padding: 40 }}>
            <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Case Update Alerts</div>
            <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Get notified when case status changes · ₹49/month per property</div>

            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Active Subscriptions</div>
              {MOCK_PURCHASES.map(p => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${T.border}30` }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{p.property}</div>
                    <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>Next billing: May 1, 2026 · ₹49</div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Badge risk={p.risk} />
                    <Btn small variant="danger">Cancel</Btn>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24 }}>
              <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Alert History</div>
              {[
                { date: "Apr 16, 2026", msg: "Case CS-2019/447 — status updated: Active (Next hearing scheduled)", prop: "Plot 45, Vaishali Nagar", risk: "RED" },
                { date: "Apr 8, 2026", msg: "No change recorded this week", prop: "Shop 7, MI Road", risk: "GREEN" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: `1px solid ${T.border}30` }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: RISK_COLORS[a.risk].badge, marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 13 }}>{a.msg}</div>
                    <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{a.prop} · {a.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "special" && (
          <div style={{ padding: 40, maxWidth: 640 }}>
            <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Custom Research Request</div>
            <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Property jo database mein nahi hai — humara expert 48-72 hrs mein research karega</div>

            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ background: T.accentSoft, border: `1px solid ${T.accent}44`, borderRadius: 8, padding: 14, marginBottom: 24, fontSize: 13 }}>
                <div style={{ fontWeight: 600, color: T.accent, marginBottom: 4 }}>How it works</div>
                <div style={{ color: T.muted, lineHeight: 1.6 }}>
                  1. Request + advance payment submit karo<br />
                  2. Admin nearest expert assign karega (4 hours)<br />
                  3. Expert 48-72 hours mein research karega<br />
                  4. Report ready hone par notification milegi<br />
                  5. Agar research na ho sake — full refund 24 hrs
                </div>
              </div>

              {[
                { label: "Property Address*", ph: "Full address with landmarks", full: true },
                { label: "Khasra / Survey Number (if known)", ph: "Optional but helpful", full: true },
              ].map(f => (
                <div key={f.label} style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>{f.label}</label>
                  <input placeholder={f.ph} style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }} />
                </div>
              ))}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>City*</label>
                  <select style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }}>
                    <option>Jaipur</option><option>Jodhpur</option><option>Kota</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Complexity</label>
                  <select style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none" }}>
                    <option>Basic (₹999)</option>
                    <option>Standard (₹1,999)</option>
                    <option>Detailed (₹3,499)</option>
                    <option>Full Due Diligence (₹4,999)</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 12, color: T.muted, marginBottom: 6, fontWeight: 500 }}>Specific Questions (Optional)</label>
                <textarea rows={3} placeholder="Koi specific cheez janni hai? e.g. partition dispute hai ya nahi, loan default history..." style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 12px", color: T.text, fontSize: 13, outline: "none", resize: "vertical" }} />
              </div>

              <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: 14, marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14 }}>Advance Payment (Basic)</span>
                <span style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, color: T.gold }}>₹999</span>
              </div>

              <Btn style={{ width: "100%", padding: 14, fontSize: 15 }}>Pay ₹999 & Submit Request</Btn>
              <div style={{ color: T.muted, fontSize: 11, textAlign: "center", marginTop: 12 }}>Full refund if research cannot be completed · Payment via Razorpay</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════
export default function CivilCheck() {
  const [role, setRole] = useState(null);

  if (!role) return <PortalSelector onSelect={setRole} />;

  if (role === "admin") return <AdminPanel onBack={() => setRole(null)} />;
  if (role === "seller") return <SellerPanel onBack={() => setRole(null)} />;
  if (role === "buyer") return <div>Buyer Panel Coming Soon</div>;

  return null;
}
