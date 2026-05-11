import { useState, useEffect } from "react";
import {
  Star,
  MapPin,
  Calendar,
  Shield,
  Info,
  Check,
  ArrowLeft,
  Phone,
  User,
} from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format, differenceInDays } from "date-fns";
import { useNavigate } from "react-router";
import { getEquipment, getCurrentUser, rentEquipment } from "@/app/utils/localData";
import { toast } from "sonner";

const CATEGORY_ICONS = {
  Construction: "🏗️",
  Events: "🎪",
  Industrial: "⚙️",
  Medical: "🏥",
  Tech: "💻",
};

export default function EquipmentDetail({ params }) {
  const { id } = params;
  const user = getCurrentUser();
  const navigate = useNavigate();
  const [range, setRange] = useState({ from: null, to: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [item, setItem] = useState(null);

  useEffect(() => {
    const allItems = getEquipment();
    const foundItem = allItems.find(i => i.id === id);
    if (foundItem) {
      setItem(foundItem);
    }
  }, [id]);

  if (!item)
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-[#FFFCF9]">
        <div className="text-center">
          <div className="text-4xl mb-3">⏳</div>
          <p className="text-sm text-[#78716C]">Loading equipment details...</p>
        </div>
      </div>
    );

  const days =
    range.from && range.to ? differenceInDays(range.to, range.from) + 1 : 0;
  const totalPrice = days * item.price_per_day;

  const handleBooking = async () => {
    if (!user) {
      navigate("/account/signin");
      return;
    }
    if (!range.from || !range.to) {
      setError("Please select a date range");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      // Mock booking delay
      await new Promise(resolve => setTimeout(resolve, 800));
      rentEquipment(item, user);
      toast.success("Equipment rented successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FFFCF9] font-inter min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#78716C] hover:text-[#1C1917] mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Marketplace
        </a>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left */}
          <div className="space-y-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#F5F0EB] border border-[#E7E5E0]">
              <img
                src={item.image_url}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#FEF9F4] border border-[#F0EDE8] text-[#EA580C] text-[11px] font-semibold">
                  {CATEGORY_ICONS[item.category]} {item.category}
                </span>
                <div className="flex items-center gap-1.5 rounded-full border border-[#E7E5E0] bg-white px-3 py-1 text-[11px] font-medium text-[#57534E]">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500" />{" "}
                  Available Now
                </div>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-[#1C1917] mb-2">
                {item.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-[#78716C] mb-6">
                <div className="flex items-center gap-1">
                  <Star size={14} fill="#EA580C" className="text-[#EA580C]" />
                  <span className="font-semibold text-[#1C1917]">4.8</span>
                  <span>(24 reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{item.location}</span>
                </div>
              </div>
              <div className="border-t border-[#F0EDE8] pt-5">
                <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
                  About this equipment
                </h3>
                <p className="text-sm text-[#78716C] leading-relaxed">
                  {item.description || "No description provided."}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "Full inspection before delivery",
                  "Operator manual included",
                  "24/7 customer support",
                  "Insurance coverage",
                ].map((perk) => (
                  <div
                    key={perk}
                    className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#E7E5E0]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#FEF9F4] flex items-center justify-center shrink-0">
                      <Check size={11} className="text-[#EA580C]" />
                    </div>
                    <span className="text-xs text-[#57534E] font-medium">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-8 border-t border-[#F0EDE8]">
                <h3 className="text-sm font-semibold text-[#1C1917] mb-4">
                  Vendor Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-[#FEF9F4] flex items-center justify-center shrink-0">
                      <User className="text-[#EA580C]" size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#A8A29E] uppercase tracking-wider">Contact Person</p>
                      <p className="text-sm font-semibold text-[#1C1917]">{item.contact_name || "Official Vendor"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-[#FEF9F4] flex items-center justify-center shrink-0">
                      <Phone className="text-[#EA580C]" size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#A8A29E] uppercase tracking-wider">Phone Number</p>
                      <p className="text-sm font-semibold text-[#1C1917]">{item.contact_phone || "+91 XXXXX XXXXX"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6 shadow-sm">
              <div className="flex items-end gap-1 mb-5 pb-5 border-b border-[#F5F0EB]">
                <span className="text-3xl font-bold text-[#1C1917]">
                  ₹{item.price_per_day}
                </span>
                <span className="text-sm text-[#A8A29E] mb-1">/ day</span>
              </div>
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={14} className="text-[#EA580C]" />
                  <span className="text-xs font-semibold text-[#1C1917]">
                    Select Rental Period
                  </span>
                </div>
                <div className="rounded-xl border border-[#E7E5E0] bg-[#FFFCF9] p-3 flex justify-center overflow-hidden">
                  <DayPicker
                    mode="range"
                    selected={range}
                    onSelect={setRange}
                  />
                </div>
              </div>
              {days > 0 && (
                <div className="space-y-2.5 mb-5 p-4 rounded-xl bg-[#FEF9F4] border border-[#F0EDE8]">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#78716C]">
                      ₹{item.price_per_day} × {days} days
                    </span>
                    <span className="font-medium text-[#1C1917]">
                      ₹{totalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#78716C]">Service fee (5%)</span>
                    <span className="font-medium text-[#1C1917]">
                      ₹{(totalPrice * 0.05).toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#F0EDE8] flex justify-between">
                    <span className="text-sm font-bold text-[#1C1917]">
                      Total
                    </span>
                    <span className="text-lg font-bold text-[#EA580C]">
                      ₹{(totalPrice * 1.05).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
              {error && (
                <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-100 flex items-center gap-2">
                  <Info size={14} /> {error}
                </div>
              )}
              <button
                onClick={handleBooking}
                disabled={loading || !range.from || !range.to}
                className="w-full rounded-xl bg-[#EA580C] py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-all disabled:opacity-50 shadow-sm"
              >
                {loading ? "Processing..." : "Reserve Equipment"}
              </button>
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#A8A29E]">
                <Shield size={12} className="text-green-600" /> Protected by
                EasyRent Guarantee
              </div>
            </div>
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FEF9F4] flex items-center justify-center shrink-0">
                <Check size={15} className="text-[#EA580C]" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#1C1917]">
                  Instant Confirmation
                </h4>
                <p className="text-[11px] text-[#78716C] mt-0.5">
                  Vendors typically respond within 2 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        .rdp { --rdp-cell-size: 34px; --rdp-accent-color: #EA580C; --rdp-background-color: #FEF9F4; margin: 0; font-size: 13px; }
        .rdp-day_selected, .rdp-day_selected:hover { background-color: #EA580C !important; color: white !important; border-radius: 8px; }
        .rdp-day_range_middle { background-color: #FEF9F4 !important; color: #EA580C !important; }
        .rdp-button:hover:not([disabled]):not(.rdp-day_selected) { background-color: #FEF9F4; border-radius: 8px; }
      `}</style>
    </div>
  );
}
