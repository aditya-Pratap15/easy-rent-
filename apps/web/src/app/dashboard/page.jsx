import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getCurrentUser, getRentals, addEquipment } from "../utils/localData";
import { Package, Clock, MapPin, ChevronRight, User, Settings, Plus, X, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [rentals, setRentals] = useState([]);
  const [showListForm, setShowListForm] = useState(false);
  const [newEq, setNewEq] = useState({
    name: "",
    category: "Construction",
    price_per_day: "",
    location: "",
    image_url: "",
    description: ""
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate("/account/signin");
      return;
    }
    setUser(currentUser);
    setRentals(getRentals());
  }, []);

  const handleListEquipment = (e) => {
    e.preventDefault();
    if (!newEq.name || !newEq.price_per_day || !newEq.location) {
      toast.error("Please fill in required fields");
      return;
    }
    
    addEquipment({
      ...newEq,
      price_per_day: Number(newEq.price_per_day),
      owner_email: user.email,
      image_url: newEq.image_url || "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400"
    });
    
    toast.success("Equipment listed successfully!");
    setShowListForm(false);
    setNewEq({
      name: "",
      category: "Construction",
      price_per_day: "",
      location: "",
      image_url: "",
      description: ""
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FFFCF9] font-inter">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#1C1917]">User Dashboard</h1>
            <p className="text-[#78716C] mt-1">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowListForm(true)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-bold hover:bg-[#C2410C] transition-all shadow-md shadow-orange-200"
            >
              <Plus size={18} /> List Your Equipment
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E7E5E0] bg-white text-sm font-semibold text-[#57534E] hover:border-[#EA580C] transition-all">
              <Settings size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Rentals List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#1C1917] flex items-center gap-2">
                  <Package size={20} className="text-[#EA580C]" /> Your Active Rentals
                </h2>
                <span className="bg-[#FEF3C7] text-[#92400E] text-xs font-bold px-2.5 py-1 rounded-full">
                  {rentals.length} Items
                </span>
              </div>

              {rentals.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-[#F5F0EB] rounded-2xl">
                  <p className="text-[#A8A29E] text-sm">You haven't rented any equipment yet.</p>
                  <a href="/" className="inline-block mt-4 text-[#EA580C] font-bold text-sm hover:underline">
                    Browse Marketplace
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {rentals.map((rental) => (
                    <div key={rental.rental_id} className="flex items-center gap-4 p-4 rounded-2xl border border-[#F5F0EB] hover:border-[#EA580C] transition-all group">
                      <img src={rental.image_url} alt={rental.name} className="w-20 h-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-[#1C1917]">{rental.name}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-xs text-[#78716C]">
                            <MapPin size={12} /> {rental.location}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-[#78716C]">
                            <Clock size={12} /> Rented on {new Date(rental.rented_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#1C1917]">₹{rental.price_per_day}</p>
                        <p className="text-[10px] text-[#A8A29E]">per day</p>
                      </div>
                      <ChevronRight size={18} className="text-[#E7E5E0] group-hover:text-[#EA580C] ml-2" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#1C1917] rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-2">Grow your business?</h2>
                <p className="text-[#A8A29E] text-sm mb-6 max-w-sm">List your equipment on EasyRent and reach thousands of potential renters across India.</p>
                <button 
                  onClick={() => setShowListForm(true)}
                  className="bg-[#EA580C] hover:bg-[#C2410C] text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all"
                >
                  Start Listing
                </button>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#EA580C] opacity-10 blur-3xl -mr-20 -mt-20" />
            </div>
          </div>

          {/* Sidebar - Profile & Quick Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 shadow-sm text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#EA580C] to-[#F97316] rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-[#1C1917]">{user.name}</h2>
              <p className="text-[#78716C] text-sm">{user.email}</p>
              <div className="mt-6 pt-6 border-t border-[#F5F0EB] grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#A8A29E] uppercase tracking-wider font-bold">Total Spent</p>
                  <p className="text-lg font-bold text-[#1C1917]">₹0</p>
                </div>
                <div>
                  <p className="text-xs text-[#A8A29E] uppercase tracking-wider font-bold">Rewards</p>
                  <p className="text-lg font-bold text-[#EA580C]">120 pts</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 shadow-sm">
              <h3 className="font-bold text-[#1C1917] mb-4">Quick Links</h3>
              <div className="space-y-2">
                {['Browse Marketplace', 'Rental History', 'Payment Methods', 'Safety Guidelines'].map((link) => (
                  <button key={link} className="w-full text-left px-4 py-2 rounded-xl text-sm text-[#57534E] hover:bg-[#FEF9F4] hover:text-[#EA580C] transition-all flex items-center justify-between">
                    {link} <ChevronRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* List Equipment Modal */}
      {showListForm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-[#1C1917]/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b border-[#F5F0EB]">
              <h2 className="text-xl font-bold text-[#1C1917]">List New Equipment</h2>
              <button onClick={() => setShowListForm(false)} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors">
                <X size={20} className="text-[#78716C]" />
              </button>
            </div>
            
            <form onSubmit={handleListEquipment} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto scrollbar-hide">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Equipment Name*</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Honda 5kVA Silent Generator"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm"
                    value={newEq.name}
                    onChange={e => setNewEq({...newEq, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Category</label>
                  <select 
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm bg-white"
                    value={newEq.category}
                    onChange={e => setNewEq({...newEq, category: e.target.value})}
                  >
                    <option>Construction</option>
                    <option>Industrial</option>
                    <option>Events</option>
                    <option>Medical</option>
                    <option>Tech</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Price / Day (₹)*</label>
                  <input 
                    type="number" 
                    required
                    placeholder="2500"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm"
                    value={newEq.price_per_day}
                    onChange={e => setNewEq({...newEq, price_per_day: e.target.value})}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Location*</label>
                  <div className="relative">
                    <MapPin size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8A29E]" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Andheri East, Mumbai"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm"
                      value={newEq.location}
                      onChange={e => setNewEq({...newEq, location: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Image URL (Optional)</label>
                  <div className="relative">
                    <ImageIcon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A8A29E]" />
                    <input 
                      type="text" 
                      placeholder="https://example.com/image.jpg"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm"
                      value={newEq.image_url}
                      onChange={e => setNewEq({...newEq, image_url: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#57534E] uppercase mb-1.5">Description</label>
                  <textarea 
                    rows={3}
                    placeholder="Describe the condition and specs of your equipment..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E0] outline-none focus:border-[#EA580C] transition-all text-sm resize-none"
                    value={newEq.description}
                    onChange={e => setNewEq({...newEq, description: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowListForm(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-[#E7E5E0] text-sm font-bold text-[#57534E] hover:bg-[#FEF9F4] transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-xl bg-[#EA580C] text-white text-sm font-bold hover:bg-[#C2410C] transition-all shadow-md shadow-orange-100"
                >
                  Confirm Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
