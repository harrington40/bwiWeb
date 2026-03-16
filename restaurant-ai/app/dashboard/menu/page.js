"use client";

import { useState, useEffect } from "react";
import {
  ChefHat, Search, Plus, ToggleLeft, ToggleRight,
  Edit2, Trash2, Star, Tag, Eye, EyeOff, AlertTriangle, RefreshCw, Wifi, WifiOff,
} from "lucide-react";
import { useMenuItems } from "../../../lib/hooks/useMenuItems.js";

// ── Data ──────────────────────────────────────────────────────────────────────

let _mid = 1;
function mkItem(name, price, cat, desc, popular = false, available = true, dietary = []) {
  return { id: _mid++, name, price, cat, desc, popular, available, dietary };
}

const CATEGORIES = ["All", "Starters", "Mains", "Desserts", "Drinks", "Specials"];

const MENU_ITEMS = [
  mkItem("Truffle Fries",         8.50,  "Starters", "Crispy fries with black truffle oil & parmesan",  true,  true,  ["v","gf"]),
  mkItem("Soup of the Day",       7.00,  "Starters", "Ask your server for today's selection",           false, true,  ["v"]),
  mkItem("Bruschetta",            9.00,  "Starters", "Toasted sourdough, heirloom tomato, basil",       false, true,  ["v","vg"]),
  mkItem("Calamari Fritti",      12.00,  "Starters", "Lightly battered squid, aioli dipping sauce",    true,  true,  []),
  mkItem("Shrimp Cocktail",      14.00,  "Starters", "Chilled Gulf shrimp, house cocktail sauce",      false, false, ["gf"]),

  mkItem("Pan-Seared Salmon",    26.00,  "Mains",   "Atlantic salmon, lemon beurre blanc, asparagus",  true,  true,  ["gf"]),
  mkItem("8 oz Sirloin Steak",   34.00,  "Mains",   "USDA Choice, peppercorn sauce, frites",           true,  true,  ["gf"]),
  mkItem("Mushroom Risotto",     22.00,  "Mains",   "Arborio rice, wild mushrooms, truffle, parmesan", true,  true,  ["v","gf"]),
  mkItem("Brick Chicken",        24.00,  "Mains",   "Half bird, lemon herb jus, roasted potatoes",     false, true,  ["gf"]),
  mkItem("Linguine Vongole",     23.00,  "Mains",   "Manila clams, white wine, garlic, chili",         false, true,  []),
  mkItem("Lamb Rack",            38.00,  "Mains",   "Two-bone rack, mint gremolata, polenta",          false, false, ["gf"]),
  mkItem("Veggie Burger",        19.00,  "Mains",   "Beetroot & lentil patty, avocado, brioche bun",   false, true,  ["v","vg"]),

  mkItem("Crème Brûlée",         9.00,  "Desserts", "Classic vanilla, caramelised sugar crust",        true,  true,  ["v","gf"]),
  mkItem("Chocolate Lava Cake",  11.00, "Desserts", "Warm dark chocolate, vanilla bean ice cream",     true,  true,  ["v"]),
  mkItem("Tiramisu",             10.00, "Desserts", "Espresso-soaked ladyfingers, mascarpone cream",   false, true,  ["v"]),
  mkItem("Seasonal Sorbet",       7.00, "Desserts", "Ask your server for today's flavours",            false, true,  ["v","vg","gf"]),

  mkItem("Still Water 500ml",     3.00, "Drinks",  "Still mineral water",                             false, true,  ["v","vg","gf"]),
  mkItem("Lemonade",              5.00, "Drinks",  "Freshly squeezed, house recipe",                  false, true,  ["v","vg","gf"]),
  mkItem("House Red Wine (glass)",9.00, "Drinks",  "Malbec, Mendoza, Argentina",                      true,  true,  ["v","vg"]),
  mkItem("House White Wine (gl)", 9.00, "Drinks",  "Sauvignon Blanc, Marlborough, NZ",                true,  true,  ["v","vg"]),
  mkItem("Craft Beer",            7.50, "Drinks",  "Rotating local selection",                        false, true,  ["v","vg"]),
  mkItem("Espresso",              3.50, "Drinks",  "Double shot, single origin",                      false, true,  ["v","vg","gf"]),

  mkItem("Chef's Tasting (5 cse)",95.00,"Specials","Seasonal, changes daily — ask for allergen info", true,  true,  []),
  mkItem("Weekend Brunch板",     28.00,"Specials","Sat–Sun only: eggs, pancakes, smoked salmon",      false, false, []),
];

const DIETARY_META = {
  v:  { label: "V", title: "Vegetarian",  color: "#4ade80" },
  vg: { label: "VG",title: "Vegan",       color: "#86efac" },
  gf: { label: "GF",title: "Gluten-Free", color: "#fcd34d" },
};

// ── Edit modal ─────────────────────────────────────────────────────────────────

function EditModal({ item, onSave, onClose }) {
  const [form, setForm] = useState({ name: item.name, price: item.price, desc: item.desc });
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="w-full max-w-sm rounded-xl border border-stone-800/60 overflow-hidden"
        style={{ background: "var(--bg-card)" }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-800/50">
          <div className="text-sm font-bold" style={{ color: "var(--text-main)" }}>Edit Item</div>
          <button onClick={onClose} className="text-xs" style={{ color: "var(--text-muted)" }}>✕</button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-[10px] mb-1 block" style={{ color: "var(--text-muted)" }}>Name</label>
            <input value={form.name} onChange={e => set("name", e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
          </div>
          <div>
            <label className="text-[10px] mb-1 block" style={{ color: "var(--text-muted)" }}>Price ($)</label>
            <input type="number" step="0.5" value={form.price} onChange={e => set("price", parseFloat(e.target.value))}
              className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
          </div>
          <div>
            <label className="text-[10px] mb-1 block" style={{ color: "var(--text-muted)" }}>Description</label>
            <textarea value={form.desc} onChange={e => set("desc", e.target.value)} rows={2}
              className="w-full px-3 py-2 rounded-lg text-sm border outline-none resize-none"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
          </div>
          <button onClick={() => { onSave(item.id, form); onClose(); }}
            className="w-full py-2.5 rounded-xl text-sm font-bold"
            style={{ background: "var(--accent)", color: "#0c0a08" }}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function MenuPage() {
  const [items, setItems]           = useState(MENU_ITEMS);
  const [cat, setCat]               = useState("All");
  const [search, setSearch]         = useState("");
  const [editItem, setEditItem]     = useState(null);
  const [showUnavail, setShowUnavail] = useState(true);
  const [useApiData,  setUseApiData] = useState(false);

  // Live data from the seed menu API
  const { items: apiItems, loading: apiLoading, error: apiError, refresh: apiRefresh } = useMenuItems();

  // Merge API items into local state when the API tab is active
  const displayItems = useApiData && apiItems.length > 0
    ? apiItems.map(i => ({
        id:        i.id,
        name:      i.name,
        price:     i.price,
        cat:       i.category,
        desc:      i.description ?? "",
        popular:   false,
        available: i.available,
        dietary:   [],
      }))
    : items;

  function toggle(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, available: !i.available } : i));
  }
  function togglePopular(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, popular: !i.popular } : i));
  }
  function saveEdit(id, form) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...form } : i));
  }

  const filtered = displayItems.filter(i => {
    const matchCat = cat === "All" || i.cat === cat;
    const matchSearch = !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.desc.toLowerCase().includes(search.toLowerCase());
    const matchAvail = showUnavail || i.available;
    return matchCat && matchSearch && matchAvail;
  });

  const counts = {};
  CATEGORIES.forEach(c => {
    counts[c] = c === "All" ? displayItems.length : displayItems.filter(i => i.cat === c).length;
  });
  const availableCount   = displayItems.filter(i => i.available).length;
  const unavailableCount = displayItems.length - availableCount;
  const popularCount     = displayItems.filter(i => i.popular).length;

  return (
    <main className="p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.1)" }}>
            <ChefHat size={17} style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Menu Management</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>{displayItems.length} items · {availableCount} available</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* OrientDB data toggle */}
          <button
            onClick={() => { setUseApiData(v => !v); if (!useApiData) apiRefresh(); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors"
            style={{
              background: useApiData ? "rgba(96,165,250,0.1)" : "transparent",
              color:      useApiData ? "#60a5fa" : "var(--text-muted)",
              borderColor: useApiData ? "rgba(96,165,250,0.3)" : "#3d3530",
            }}>
            {useApiData ? <Wifi size={11} /> : <WifiOff size={11} />}
            {useApiData ? "Live DB" : "Static"}
            {apiLoading && <RefreshCw size={9} className="animate-spin ml-0.5" />}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
            style={{ background: "var(--accent)", color: "#0c0a08" }}>
            <Plus size={14} /> Add Item
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Available",    val: availableCount,   color: "#4ade80" },
          { label: "86'd / Off",   val: unavailableCount, color: "#f87171" },
          { label: "Popular Items",val: popularCount,     color: "var(--accent)" },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-3 border border-stone-800/40 flex items-center gap-3"
            style={{ background: "var(--bg-card)" }}>
            <div className="text-xl font-bold leading-none" style={{ color: s.color }}>{s.val}</div>
            <div className="text-[10px] leading-tight" style={{ color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Category tabs */}
        <div className="flex rounded-lg overflow-hidden border border-stone-800/60 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className="px-3 py-1.5 text-[10px] font-medium transition-colors"
              style={{ background: cat === c ? "rgba(245,158,11,0.12)" : "transparent",
                       color: cat === c ? "var(--accent)" : "var(--text-muted)" }}>
              {c} <span className="opacity-50 ml-0.5">{counts[c]}</span>
            </button>
          ))}
        </div>
        {/* Search */}
        <div className="relative ml-auto">
          <Search size={11} className="absolute left-2 top-1/2 -translate-y-1/2" style={{ color: "var(--text-dim)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…"
            className="pl-7 pr-3 py-1.5 rounded-lg text-[11px] border outline-none w-40"
            style={{ background: "var(--bg-card)", borderColor: "#3d3530", color: "var(--text-main)" }} />
        </div>
        {/* Show unavailable toggle */}
        <button onClick={() => setShowUnavail(v => !v)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] border transition-colors"
          style={{ borderColor: "#3d3530", background: showUnavail ? "rgba(239,68,68,0.05)" : "var(--bg-card)",
                   color: showUnavail ? "#f87171" : "var(--text-muted)" }}>
          {showUnavail ? <Eye size={11} /> : <EyeOff size={11} />}
          {showUnavail ? "Showing 86'd" : "Hiding 86'd"}
        </button>
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
        {filtered.map(item => (
          <div key={item.id}
            className="rounded-xl border p-4 transition-all"
            style={{
              background: "var(--bg-card)",
              borderColor: item.available ? "rgba(255,255,255,0.05)" : "rgba(239,68,68,0.2)",
              opacity: item.available ? 1 : 0.7,
            }}>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm font-semibold truncate" style={{ color: "var(--text-main)" }}>{item.name}</span>
                  {item.popular && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold"
                      style={{ background: "rgba(245,158,11,0.12)", color: "var(--accent)" }}>
                      ★ Popular
                    </span>
                  )}
                </div>
                <div className="text-[10px] mt-0.5 leading-snug" style={{ color: "var(--text-muted)" }}>{item.desc}</div>
              </div>
              <div className="text-base font-bold tabular-nums shrink-0" style={{ color: "var(--text-main)" }}>
                ${item.price.toFixed(2)}
              </div>
            </div>

            {/* Dietary */}
            {item.dietary.length > 0 && (
              <div className="flex gap-1 mb-2 flex-wrap">
                {item.dietary.map(d => (
                  <span key={d} title={DIETARY_META[d]?.title}
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                    style={{ background: "rgba(255,255,255,0.04)", color: DIETARY_META[d]?.color || "#aaa" }}>
                    {DIETARY_META[d]?.label || d.toUpperCase()}
                  </span>
                ))}
              </div>
            )}

            {/* Not available banner */}
            {!item.available && (
              <div className="text-[9px] font-semibold mb-2 flex items-center gap-1"
                style={{ color: "#f87171" }}>
                <AlertTriangle size={9} /> 86&#39;d — Currently unavailable
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              {/* Availability toggle */}
              <button onClick={() => toggle(item.id)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-semibold transition-colors"
                style={{ background: item.available ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)",
                         color: item.available ? "#4ade80" : "#f87171" }}>
                {item.available ? <ToggleRight size={11} /> : <ToggleLeft size={11} />}
                {item.available ? "Available" : "86'd"}
              </button>
              {/* Popular toggle */}
              <button onClick={() => togglePopular(item.id)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] transition-colors"
                style={{ background: item.popular ? "rgba(245,158,11,0.08)" : "rgba(255,255,255,0.03)",
                         color: item.popular ? "var(--accent)" : "var(--text-dim)" }}>
                <Star size={9} fill={item.popular ? "currentColor" : "none"} /> Featured
              </button>
              {/* Edit */}
              <button onClick={() => setEditItem(item)}
                className="ml-auto p-1.5 rounded-lg hover:bg-stone-800/60 transition-colors"
                style={{ color: "var(--text-muted)" }}>
                <Edit2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editItem && <EditModal item={editItem} onSave={saveEdit} onClose={() => setEditItem(null)} />}
    </main>
  );
}
