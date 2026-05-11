import { useState, useEffect } from "react";
import {
  Package,
  ClipboardList,
  IndianRupee,
  Plus,
  MoreVertical,
  Search,
  TrendingUp,
} from "lucide-react";

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("listings");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/vendor/listings")
      .then((res) => res.json())
      .then((data) => {
        setListings(data.listings || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch listings", err);
        setLoading(false);
      });
  }, []);

  const totalRevenue = listings.reduce(
    (sum, item) =>
      sum + parseFloat(item.price_per_day) * parseInt(item.total_rentals || 0),
    0,
  );
  const activeCount = listings.filter((l) => l.status === "available").length;

  const stats = [
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-green-50 text-green-600",
      trend: "+12%",
    },
    {
      label: "Active Listings",
      value: activeCount.toString(),
      icon: Package,
      color: "bg-[#FEF9F4] text-[#EA580C]",
      trend: `+${activeCount}`,
    },
    {
      label: "Total Bookings",
      value: listings
        .reduce((s, i) => s + parseInt(i.total_rentals || 0), 0)
        .toString(),
      icon: ClipboardList,
      color: "bg-blue-50 text-blue-600",
      trend: "Live",
    },
  ];

  const tabs = ["listings", "orders"];

  return (
    <div className="min-h-screen bg-[#FFFCF9] font-inter">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#1C1917]">
              Vendor Dashboard
            </h1>
            <p className="text-sm text-[#78716C] mt-1">
              Manage your equipment, rentals, and earnings.
            </p>
          </div>
          <a
            href="/vendor/listings/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-all shadow-sm"
          >
            <Plus size={16} /> Add New Equipment
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E7E5E0] bg-white p-6 hover:border-[#EA580C] transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
                <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                  {stat.trend}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#A8A29E] uppercase tracking-wider mb-1">
                {stat.label}
              </p>
              <h3 className="text-2xl font-bold text-[#1C1917]">
                {stat.value}
              </h3>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 bg-[#F5F0EB] p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${activeTab === tab ? "bg-white text-[#1C1917] shadow-sm" : "text-[#78716C] hover:text-[#1C1917]"}`}
            >
              {tab === "listings" ? "My Equipment" : "Rental Orders"}
            </button>
          ))}
        </div>

        {/* Table Card */}
        <div className="rounded-2xl border border-[#E7E5E0] bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#F5F0EB] flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1C1917]">
              {activeTab === "listings" ? "All Listings" : "Recent Orders"}
            </h2>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]"
                size={14}
              />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 rounded-xl border border-[#E7E5E0] text-xs text-[#1C1917] outline-none focus:ring-2 focus:ring-[#EA580C] bg-[#FFFCF9]"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-[#78716C]">
              Loading your listings...
            </div>
          ) : listings.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-sm text-[#78716C] mb-4">
                No equipment listed yet.
              </p>
              <a
                href="/vendor/listings/new"
                className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                <Plus size={16} /> Add Your First Listing
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FFFCF9] border-b border-[#F5F0EB] text-[11px] font-semibold text-[#A8A29E] uppercase tracking-wider">
                    <th className="px-6 py-3">Equipment</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Price / Day</th>
                    <th className="px-6 py-3">Rentals</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F0EB]">
                  {listings.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#FFFCF9] transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#1C1917]">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#78716C]">
                        {item.category}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${item.status === "available" ? "bg-green-50 text-green-700 border-green-100" : "bg-[#FEF9F4] text-[#EA580C] border-[#F0EDE8]"}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${item.status === "available" ? "bg-green-500" : "bg-[#EA580C]"}`}
                          />
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-[#1C1917]">
                        ₹{item.price_per_day}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#78716C]">
                        {item.total_rentals || 0}×
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[#A8A29E] hover:text-[#1C1917]">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
