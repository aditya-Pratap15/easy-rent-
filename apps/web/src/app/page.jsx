import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Filter,
  Star,
  Zap,
  Shield,
  Headphones,
  ChevronRight,
} from "lucide-react";

const CATEGORY_ICONS = {
  All: "🏗️",
  Construction: "🏗️",
  Events: "🎪",
  Industrial: "⚙️",
  Medical: "🏥",
  Tech: "💻",
};

const PERKS = [
  { icon: Zap, title: "Instant Booking", desc: "Reserve in under 2 minutes" },
  { icon: Shield, title: "Insured Rentals", desc: "Every rental is covered" },
  { icon: Headphones, title: "24/7 Support", desc: "We're always available" },
];

const CATEGORIES = [
  "All",
  "Construction",
  "Events",
  "Industrial",
  "Medical",
  "Tech",
];

import { getEquipment, initLocalData } from "./utils/localData";

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initLocalData();
    fetchEquipment();
  }, [category]);

  const fetchEquipment = () => {
    setLoading(true);
    try {
      let allItems = getEquipment();
      
      if (category !== "All") {
        allItems = allItems.filter(item => item.category === category);
      }
      
      if (search) {
        const s = search.toLowerCase();
        allItems = allItems.filter(item => 
          item.name.toLowerCase().includes(s) || 
          item.description.toLowerCase().includes(s)
        );
      }
      
      setItems(allItems);
    } catch (err) {
      console.error("Failed to fetch equipment", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-inter bg-[#FFFCF9] min-h-screen">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#1C1917] py-24 px-4">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#EA580C] opacity-10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-[#F97316] opacity-10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FB923C] text-xs font-semibold mb-6 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FB923C]" />
            India's Trusted Equipment Marketplace
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.15]">
            Rent Any Equipment,
            <br />
            <span className="text-[#FB923C]">Anywhere in India</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A8A29E] max-w-xl mx-auto mb-10">
            JCB excavators to wedding lighting rigs — find, book, and pay in
            minutes.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchEquipment();
            }}
            className="mx-auto max-w-3xl bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl"
          >
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FAFAF9]">
              <Search className="text-[#A8A29E] shrink-0" size={18} />
              <input
                type="text"
                placeholder="Search equipment, e.g. JCB, Generator..."
                className="w-full bg-transparent outline-none text-sm text-[#1C1917] placeholder:text-[#A8A29E]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FAFAF9] sm:w-44">
              <MapPin className="text-[#A8A29E] shrink-0" size={18} />
              <input
                type="text"
                placeholder="City, e.g. Mumbai"
                className="w-full bg-transparent outline-none text-sm text-[#1C1917] placeholder:text-[#A8A29E]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#EA580C] hover:bg-[#C2410C] text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-sm shrink-0"
            >
              Search
            </button>
          </form>

          {/* Perks */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {PERKS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#FB923C]" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">{title}</p>
                  <p className="text-[11px] text-[#78716C]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse ── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Category pills + filter */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                  category === cat
                    ? "bg-[#EA580C] text-white border-[#EA580C] shadow-sm"
                    : "bg-white text-[#57534E] border-[#E7E5E0] hover:border-[#EA580C] hover:text-[#EA580C]"
                }`}
              >
                <span>{CATEGORY_ICONS[cat]}</span> {cat}
              </button>
            ))}
          </div>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-[#E7E5E0] bg-white text-sm font-semibold text-[#57534E] hover:border-[#EA580C] hover:text-[#EA580C] transition-all shrink-0">
            <Filter size={14} /> Filters
          </button>
        </div>

        {/* Section heading */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#1C1917]">
              {category === "All"
                ? "All Equipment"
                : `${CATEGORY_ICONS[category]} ${category}`}
            </h2>
            <p className="text-sm text-[#78716C] mt-0.5">
              {loading ? "Loading..." : `${items.length} listings available`}
            </p>
          </div>
          {!loading && items.length > 0 && (
            <a
              href="#"
              className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] transition-colors"
            >
              View all <ChevronRight size={16} />
            </a>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-72 rounded-2xl bg-[#F5F0EB]" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-[#E7E5E0]">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-base font-semibold text-[#1C1917]">
              No equipment found
            </p>
            <p className="text-sm text-[#78716C] mt-1">
              Try a different category or search term
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <a
                key={item.id}
                href={`/equipment/${item.id}`}
                className="group bg-white rounded-2xl border border-[#E7E5E0] overflow-hidden hover:border-[#EA580C] hover:shadow-xl transition-all duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden relative bg-[#F5F0EB]">
                  <img
                    src={
                      item.image_url ||
                      "https://images.unsplash.com/photo-1579412623023-ec91602dd942?auto=format&fit=crop&q=80&w=400"
                    }
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-bold text-[#57534E] border border-[#E7E5E0] shadow-sm">
                    {CATEGORY_ICONS[item.category]} {item.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#1C1917] truncate mb-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-[#78716C] mb-3">
                    <MapPin size={11} className="text-[#A8A29E] shrink-0" />
                    <span className="truncate">{item.location || "India"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#F5F0EB]">
                    <div>
                      <span className="text-base font-extrabold text-[#1C1917]">
                        ₹{item.price_per_day}
                      </span>
                      <span className="text-xs text-[#A8A29E]">/day</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star
                        size={12}
                        fill="#EA580C"
                        className="text-[#EA580C]"
                      />
                      <span className="text-xs font-bold text-[#57534E]">
                        4.8
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* ── Trust Banner ── */}
      <section className="bg-[#FEF9F4] border-t border-[#F0EDE8] py-12 px-4 mt-6">
        <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "500+", label: "Equipment Listed" },
            { value: "50+", label: "Indian Cities" },
            { value: "1,200+", label: "Happy Renters" },
            { value: "4.9★", label: "Average Rating" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-2xl font-extrabold text-[#EA580C]">{value}</p>
              <p className="text-xs font-semibold text-[#78716C] mt-1">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
