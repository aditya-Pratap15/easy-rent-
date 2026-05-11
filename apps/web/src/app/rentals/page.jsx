import { useState, useEffect } from "react";
import { Calendar, Package, MapPin, Clock, ChevronRight, Phone, User } from "lucide-react";
import { getRentals } from "@/app/utils/localData";

export default function MyRentalsPage() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getRentals();
    setRentals(data || []);
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFCF9] font-inter">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-[#1C1917]">
            My Rentals
          </h1>
          <p className="text-sm text-[#78716C] mt-1">
            Track your active bookings and rental history.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-36 rounded-2xl bg-[#F5F0EB]" />
            ))}
          </div>
        ) : rentals.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-16 text-center shadow-sm">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-lg font-bold text-[#1C1917]">No rentals yet</h3>
            <p className="text-sm text-[#78716C] mt-1 mb-6">
              Explore the marketplace to find what you need.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C2410C] transition-all"
            >
              Go to Marketplace <ChevronRight size={16} />
            </a>
          </div>
        ) : (
          <div className="space-y-5">
            {rentals.map((rental) => (
              <div
                key={rental.id}
                className="rounded-2xl border border-[#E7E5E0] bg-white overflow-hidden shadow-sm flex flex-col md:flex-row hover:border-[#EA580C] transition-all"
              >
                <div className="w-full md:w-44 aspect-video md:aspect-auto bg-[#F5F0EB] shrink-0">
                  <img
                    src={rental.equipment_image}
                    alt={rental.equipment_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-[#1C1917]">
                        {rental.equipment_name}
                      </h3>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${rental.status === "paid" ? "bg-green-50 text-green-700 border-green-100" : "bg-[#FEF9F4] text-[#EA580C] border-[#F0EDE8]"}`}
                      >
                        {rental.status === "paid"
                          ? "✓ Confirmed"
                          : rental.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-xs text-[#78716C]">
                        <Calendar size={13} className="text-[#EA580C]" />
                        {rental.start_date ? new Date(rental.start_date).toLocaleDateString("en-IN") : "Flexible"} 
                        {rental.end_date && ` – ${new Date(rental.end_date).toLocaleDateString("en-IN")}`}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#78716C]">
                        <MapPin size={13} className="text-[#EA580C]" />
                        {rental.location || rental.equipment_location}
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 rounded-xl bg-[#FEF9F4] border border-[#F0EDE8] flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <User size={13} className="text-[#EA580C]" />
                        <span className="font-medium">{rental.contact_name || "Owner"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <Phone size={13} className="text-[#EA580C]" />
                        <span className="font-medium">{rental.contact_phone || "Contact not available"}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F5F0EB] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-[#A8A29E]">
                      <Clock size={13} /> Booked{" "}
                      {new Date(rental.created_at).toLocaleDateString("en-IN")}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold text-[#A8A29E] uppercase tracking-wider">
                        Total Paid
                      </p>
                      <p className="text-xl font-bold text-[#1C1917]">
                        ₹{rental.total_price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
