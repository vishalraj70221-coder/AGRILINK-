import { useState, useEffect, useRef } from "react";
//import "./index.css";
//import "./App.css";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from "recharts";
import {
  ShoppingCart, Package, TrendingUp, MapPin, LogOut, Plus, Upload,
  Truck, CheckCircle, BarChart2, Leaf, Search, ArrowUp, ArrowDown,
  X, Activity, Zap, Star, Tag, RefreshCw, Bell, FileText, Target,
  Minus, Users, Sprout, Home, Settings, ChevronRight, Clock, Eye,
  IndianRupee, AlertTriangle, TrendingDown, Minus as MinusIcon
} from "lucide-react";

// ─── PALETTE ────────────────────────────────────────────────
const C = {
  bg: "#f5f0e8",
  card: "#ffffff",
  primary: "#1a4d2e",
  primaryHover: "#245e38",
  accent: "#d4820a",
  accentBg: "#fdf3e0",
  green: "#1a8a45",
  greenBg: "#e6f7ed",
  red: "#c0392b",
  redBg: "#fdecea",
  blue: "#1a5fa0",
  blueBg: "#e6f0fa",
  yellow: "#b8860b",
  yellowBg: "#fef9e3",
  text: "#1a1a1a",
  textMid: "#5a5a5a",
  textLight: "#9a9a9a",
  border: "#e4dbd0",
  sidebar: "#0c1f14",
  sidebarHover: "#1a3a27",
  sidebarActive: "#1a4d2e",
};

const r = "14px";
const rSm = "10px";
const shadow = "0 2px 16px rgba(0,0,0,0.07)";

const API_BASE = "http://127.0.0.1:8080/api";
const GST_RATES = { Grains: 0, Pulses: 0, Vegetables: 0, Fruits: 5, Oilseeds: 0, Commercial: 5, Spices: 5, Dairy: 5 };
const CATS = Object.keys(GST_RATES);
const LOCS = ["Punjab", "Maharashtra", "Karnataka", "UP", "Rajasthan", "Bihar", "Gujarat", "Tamil Nadu"];
const UNITS = ["kg", "quintal", "dozen", "piece", "litre", "bundle", "ton"];

const fmt = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const Tag2 = ({ label, bg, color }) => (
  <span style={{ background: bg, color, padding: "3px 10px", borderRadius: "20px", fontSize: 12, fontWeight: 600 }}>{label}</span>
);

const STATUS_STYLE = {
  delivered: { bg: C.greenBg, color: C.green, label: "✅ Delivered" },
  "in-transit": { bg: C.blueBg, color: C.blue, label: "🚚 In Transit" },
  confirmed: { bg: "#e0f7fa", color: "#006978", label: "✔ Confirmed" },
  processing: { bg: C.yellowBg, color: C.yellow, label: "⏳ Processing" },
};

// ─── LOGIN PAGE (RETAINED) ──────────────────────────────────
function LoginPage({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("buyer");
  const [location, setLocation] = useState("Punjab");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch(`${API_BASE}/auth/${isRegister ? 'register' : 'login'}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isRegister ? { name, email, password, role, location } : { email, password })
      });
      if (!res.ok) throw new Error(await res.text() || "Invalid credentials");
      onLogin(await res.json());
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, #0c1f14 0%, #1a4d2e 60%, #2d6a3f 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>🌱</div>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 42, fontWeight: 700, color: "#fff" }}>AgriLink</div>
          <div style={{ color: "#a8d5b5", fontSize: 16 }}>Enterprise Marketplace</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.08)", padding: 40, borderRadius: 24, backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {isRegister && <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required style={{ padding: 14, borderRadius: rSm, border: "none", background: "rgba(255,255,255,0.12)", color: "#fff" }} />}
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 14, borderRadius: rSm, border: "none", background: "rgba(255,255,255,0.12)", color: "#fff" }} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: 14, borderRadius: rSm, border: "none", background: "rgba(255,255,255,0.12)", color: "#fff" }} />
            {isRegister && (
              <div style={{ display: "flex", gap: 12 }}>
                <select value={role} onChange={e => setRole(e.target.value)} style={{ flex: 1, padding: 14, borderRadius: rSm, background: "rgba(255,255,255,0.12)", color: "#fff", border: "none" }}><option value="buyer">Buyer</option><option value="farmer">Farmer</option></select>
                <select value={location} onChange={e => setLocation(e.target.value)} style={{ flex: 1, padding: 14, borderRadius: rSm, background: "rgba(255,255,255,0.12)", color: "#fff", border: "none" }}>{LOCS.map(l => <option key={l}>{l}</option>)}</select>
              </div>
            )}
            {error && <div style={{ color: "#ff8b8b", fontSize: 12, textAlign: "center" }}>{error}</div>}
            <button type="submit" disabled={loading} style={{ padding: 16, borderRadius: rSm, background: "#fff", color: C.sidebar, fontWeight: 800, cursor: "pointer", border: "none" }}>{loading ? "..." : (isRegister ? "Join AgriLink" : "Login")}</button>
          </form>
          <button onClick={() => setIsRegister(!isRegister)} style={{ background: "none", border: "none", color: "#a8d5b5", marginTop: 20, width: "100%", cursor: "pointer" }}>{isRegister ? "Have an account? Login" : "New? Create account"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── FARMER VIEWS ───────────────────────────────────────────
function MyCropsView({ crops, onAddCrop }) {
  const [showModal, setShowModal] = useState(false);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div><h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: 0, fontFamily: "'Fraunces', serif" }}>My Crops</h1><p style={{ color: C.textLight, fontSize: 14 }}>{crops.length} active listings</p></div>
        <button onClick={() => setShowModal(true)} style={{ background: C.primary, color: "#fff", border: "none", borderRadius: rSm, padding: "11px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}><Plus size={16} /> Add Crop</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {crops.map(c => (
          <div key={c.id} style={{ background: "#fff", borderRadius: r, padding: 20, boxShadow: shadow, border: `1px solid ${C.border}` }}>
             <div style={{ fontSize: 48, marginBottom: 16 }}>{c.emoji || "🌾"}</div>
             <div style={{ fontWeight: 700, fontSize: 18, color: C.text }}>{c.name}</div>
             <div style={{ color: C.textLight, fontSize: 12, marginBottom: 12 }}>{c.description}</div>
             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 800, color: C.primary, fontSize: 20 }}>{fmt(c.price)}/{c.unit}</div>
                <div style={{ fontSize: 12, background: C.greenBg, color: C.green, padding: "2px 8px", borderRadius: 10 }}>Stock: {c.stock}</div>
             </div>
          </div>
        ))}
      </div>
      {showModal && <AddCropModal onClose={() => setShowModal(false)} onAdd={(d) => { onAddCrop(d); setShowModal(false); }} />}
    </div>
  );
}

function AddCropModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", category: "Grains", price: "", unit: "kg", stock: "", description: "", emoji: "🌾" });
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
       <div style={{ background: "#fff", borderRadius: r, padding: 32, width: "100%", maxWidth: 500 }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", marginBottom: 20 }}>List New Harvest</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
             <input placeholder="Crop Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ gridColumn: "1/-1", padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
             <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} style={{ padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
             <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} style={{ padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
             <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} style={{ padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }}>{CATS.map(c => <option key={c}>{c}</option>)}</select>
             <select value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} style={{ padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }}>{UNITS.map(u => <option key={u}>{u}</option>)}</select>
             <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} style={{ gridColumn: "1/-1", height: 80, padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
             <button onClick={onClose} style={{ flex: 1, padding: 12, border: "none", borderRadius: 8, background: "#f0f0f0" }}>Cancel</button>
             <button onClick={() => onAdd(form)} style={{ flex: 2, padding: 12, border: "none", borderRadius: 8, background: C.primary, color: "#fff", fontWeight: 700 }}>List Crop</button>
          </div>
       </div>
    </div>
  );
}

// ─── BUYER VIEWS ────────────────────────────────────────────
function BrowseView({ crops, onAddToCart }) {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Fraunces', serif", marginBottom: 24 , color: "#1a1a1a" }}>Fresh Marketplace</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {crops.map(c => (
          <div key={c.id} style={{ background: "#fff", borderRadius: r, overflow: "hidden", boxShadow: shadow, border: `1px solid ${C.border}` }}>
            <div style={{ height: 140, background: "#f9f7f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>{c.emoji || "🌾"}</div>
            <div style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
              <div style={{ color: C.textLight, fontSize: 12 }}>{c.farmerName} • {c.location}</div>
              <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 800, color: C.primary, fontSize: 20 }}>{fmt(c.price)}/{c.unit}</div>
                <button onClick={() => onAddToCart(c)} style={{ background: C.primary, color: "#fff", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MASTER ROOT ────────────────────────────────────────────
export default function AgriLinkRoot() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [crops, setCrops] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("");

  const fetchData = async (u, t) => {
    try {
      const headers = { "Authorization": `Bearer ${t}` };
      const [cr, or] = await Promise.all([ fetch(`${API_BASE}/crops`, { headers }), fetch(`${API_BASE}/orders`, { headers }) ]);
      if (cr.ok) setCrops(await cr.json());
      if (or.ok) setOrders(await or.json());
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    const sT = localStorage.getItem("token");
    const sU = localStorage.getItem("user");
    if (sT && sU) {
      try { const u = JSON.parse(sU); setToken(sT); setUser(u); fetchData(u, sT); setView(u.role === "farmer" ? "crops" : "browse"); }
      catch (e) { localStorage.clear(); }
    }
  }, []);

  const login = (data) => {
    setUser(data.user); setToken(data.token);
    localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user));
    fetchData(data.user, data.token); setView(data.user.role === "farmer" ? "crops" : "browse");
  };

  const logout = () => { setUser(null); setToken(null); localStorage.clear(); setView(""); };
  const addToCart = (crop) => {
    setCart(prev => prev.some(i => i.id === crop.id)
        ? prev.map(i => i.id === crop.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...crop, qty: 1 }]);
  };
  const placeOrder = async () => {
    if (cart.length === 0) return alert("Cart is empty");
    const address = window.prompt("Delivery address:");
    if (!address) return;

    const items = cart.map(i => ({
      cropName: i.name, quantity: i.qty, price: i.price, unit: i.unit,
      gstRate: GST_RATES[i.category] || 0
    }));
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const gstAmount = items.reduce((s, i) => s + i.price * i.quantity * i.gstRate / 100, 0);

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({
          buyerId: user.id, buyerName: user.name, buyerCity: user.location,
          subtotal, gstAmount, total: subtotal + gstAmount,
          status: "confirmed", address, payment: "COD",
          orderDate: new Date().toLocaleDateString("en-IN"), items
        })
      });
      if (!res.ok) return alert("Order failed: " + res.status);
      setCart([]);
      fetchData(user, token);
      alert("Order placed!");
    } catch (e) { alert("Server not reachable"); }
  };
  const addCrop = async (d) => {
    try {
      const res = await fetch(`${API_BASE}/crops`, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }, body: JSON.stringify({...d, price: Number(d.price), stock: Number(d.stock), farmerName: user.name, location: user.location}) });
      if (res.ok) { fetchData(user, token); }
    } catch (e) { alert("Error adding crop"); }
  };

  if (!user) return <LoginPage onLogin={login} />;

  const navItems = user.role === "farmer" 
    ? [ { id: "crops", icon: Leaf, label: "My Crops" }, { id: "orders", icon: Package, label: "Orders" }, { id: "analytics", icon: BarChart2, label: "Analytics" } ]
    : [ { id: "browse", icon: Sprout, label: "Marketplace" }, { id: "cart", icon: ShoppingCart, label: "My Cart", badge: cart.length }, { id: "myorders", icon: Package, label: "My Orders" } ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f0e8", fontFamily: "'Outfit', sans-serif" }}>
      <style>{"body { margin: 0; }"}</style>  {/* Sidebar */}
      <div style={{ width: 240, background: C.sidebar, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: 24, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
           <div style={{ fontSize: 24, fontWeight: 700, color: "#fff", fontFamily: "'Fraunces', serif" }}>🌱 AgriLink</div>
           <div style={{ color: "#7ab890", fontSize: 11, marginTop: 4 }}>{user.role} • {user.location}</div>
        </div>
        <nav style={{ flex: 1, padding: 12 }}>
           {navItems.map(item => (
             <button key={item.id} onClick={() => setView(item.id)} style={{ width: "100%", padding: "12px", borderRadius: 8, background: view === item.id ? C.sidebarActive : "transparent", color: "#fff", border: "none", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
                <item.icon size={18} /> {item.label}
             </button>
           ))}
        </nav>
        <div style={{ padding: 12 }}>
           <button onClick={logout} style={{ width: "100%", padding: 12, color: "#ff8b8b", background: "none", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, cursor: "pointer" }}>Logout</button>
        </div>
      </div>
      {/* Main Content */}
      <main style={{ flex: 1, padding: 32, overflow: "auto" }}>
         {view === "crops" && <MyCropsView crops={crops.filter(c => c.farmerName === user.name)} onAddCrop={addCrop} />}
        {view === "browse" && <BrowseView crops={crops} onAddToCart={addToCart} />}
         {view === "cart" && (
           <div>
             <h1 style={{ fontFamily: "'Fraunces', serif" }}>My Cart</h1>
             {cart.map((i,idx) => <div key={idx} style={{ background: "#fff", padding: 16, borderRadius: 12, marginBottom: 8 }}>{i.name} × {i.qty} - {fmt(i.price * i.qty)}</div>)}
             <button onClick={placeOrder} style={{ width: "100%", padding: 16, background: C.primary, color: "#fff", border: "none", borderRadius: 8, marginTop: 16, fontWeight: 700 }}>Checkout (COD)</button>
           </div>
         )}
        {view === "myorders" && orders.filter(o => o.buyerId === user.id).map(o =>
            <div key={o.id} style={{ background: "#fff", padding: 16, borderRadius: 12, marginBottom: 8 }}>Order #{o.id} - {fmt(o.total)} - {o.status}</div>)}
        {view === "orders" && (
            <div>
              <h1>Manage Orders</h1>
              {orders.map(o => {
                const mine = (o.items || []).filter(i => i.farmerName === user.name);
                if (mine.length === 0) return null;
                return <div key={o.id} style={{ background: "#fff", padding: 16, borderRadius: 12, marginBottom: 8 }}>
                  Order #{o.id} - {o.buyerName} - {mine.map(i => `${i.cropName} × ${i.quantity}`).join(", ")} - {o.status}
                </div>;
              })}
            </div>
        )}
         {view === "analytics" && (
           <div>
             <h1 style={{ fontFamily: "'Fraunces', serif" }}>Analytics</h1>
             <div style={{ height: 300, background: "#fff", borderRadius: 14, padding: 20 }}>
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={MONTHLY}><XAxis dataKey="m" /><YAxis /><Tooltip /><Bar dataKey="rev" fill={C.primary} /></BarChart>
                </ResponsiveContainer>
             </div>
           </div>
         )}
      </main>
    </div>
  );
}

const MONTHLY = [ { m: "Jan", rev: 4000 }, { m: "Feb", rev: 3000 }, { m: "Mar", rev: 2000 }, { m: "Apr", rev: 2780 }, { m: "May", rev: 1890 }, { m: "Jun", rev: 2390 } ];