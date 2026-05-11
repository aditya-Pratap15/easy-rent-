import { useEffect, useState } from "react";
import { CheckCircle, ArrowRight, Calendar, Package } from "lucide-react";

export default function BookingSuccess() {
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    const bookingId = params.get("booking_id");
    if (sessionId && bookingId) {
      fetch("/api/bookings/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, bookingId }),
      })
        .then((res) => res.json())
        .then((data) => {
          setBooking(data.booking);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  if (loading)
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FFFCF9] font-inter">
        <div className="text-center">
          <div className="text-4xl mb-3">⏳</div>
          <p className="text-sm text-[#78716C]">Verifying your payment...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#FFFCF9] font-inter py-20 px-4">
      <div className="mx-auto max-w-lg bg-white rounded-2xl border border-[#E7E5E0] p-8 text-center shadow-sm">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-50 border border-green-100 mb-6">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] mb-2">
          Booking Confirmed! 🎉
        </h1>
        <p className="text-sm text-[#78716C] mb-8">
          Your rental has been successfully scheduled. The vendor will contact
          you with pickup instructions.
        </p>

        {booking && (
          <div className="bg-[#FEF9F4] rounded-xl border border-[#F0EDE8] p-5 text-left mb-8 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-[#E7E5E0] flex items-center justify-center shrink-0">
                <Package size={15} className="text-[#EA580C]" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-[#A8A29E] uppercase tracking-wider">
                  Equipment
                </p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  {booking.equipment_name}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-[#E7E5E0] flex items-center justify-center shrink-0">
                <Calendar size={15} className="text-[#EA580C]" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-[#A8A29E] uppercase tracking-wider">
                  Rental Dates
                </p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  {new Date(booking.start_date).toLocaleDateString("en-IN")} –{" "}
                  {new Date(booking.end_date).toLocaleDateString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <a
            href="/rentals"
            className="w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            View My Rentals <ArrowRight size={16} />
          </a>
          <a
            href="/"
            className="text-sm font-medium text-[#78716C] hover:text-[#1C1917] transition-colors"
          >
            Back to Marketplace
          </a>
        </div>
      </div>
    </div>
  );
}
