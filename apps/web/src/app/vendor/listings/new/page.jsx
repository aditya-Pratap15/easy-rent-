import { useState } from "react";
import useUpload from "@/utils/useUpload";
import { Upload, ChevronLeft, AlertCircle, CheckCircle } from "lucide-react";

const ICONS = {
  Construction: "🏗️",
  Events: "🎪",
  Industrial: "⚙️",
  Medical: "🏥",
  Tech: "💻",
};
const inputClass =
  "w-full rounded-xl border border-[#E7E5E0] bg-[#FFFCF9] px-4 py-2.5 text-sm text-[#1C1917] outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-[#EA580C] transition-all";

export default function NewListingPage() {
  const [upload, { loading: uploading }] = useUpload();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "Construction",
    price_per_day: "",
    location: "",
    image_url: "",
    contact_name: "",
    contact_phone: "",
  });
  const categories = [
    "Construction",
    "Events",
    "Industrial",
    "Medical",
    "Tech",
  ];

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const { url, error: uploadError } = await upload({
        base64: reader.result,
      });
      if (uploadError) {
        setError("Image upload failed");
      } else {
        setFormData((prev) => ({ ...prev, image_url: url }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    if (!formData.name || !formData.price_per_day) {
      setError("Please fill in all required fields");
      return;
    }
    try {
      // Use localData instead of API
      const { addEquipment } = await import("@/app/utils/localData");
      addEquipment(formData);
      
      setSuccess(true);
      setFormData({
        name: "",
        description: "",
        category: "Construction",
        price_per_day: "",
        location: "",
        image_url: "",
        contact_name: "",
        contact_phone: "",
      });
    } catch (err) {
      setError("An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFCF9] font-inter">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <a
          href="/vendor/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#78716C] hover:text-[#1C1917] mb-8 transition-colors"
        >
          <ChevronLeft size={16} /> Back to Dashboard
        </a>

        <div className="rounded-2xl border border-[#E7E5E0] bg-white p-8 shadow-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-[#1C1917]">
              List New Equipment
            </h1>
            <p className="text-sm text-[#78716C] mt-1">
              Provide details about the equipment you want to rent out.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#57534E]">
                Equipment Name *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. JCB 3DX Backhoe Loader"
                className={inputClass}
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#57534E]">
                  Category
                </label>
                <select
                  className={inputClass}
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {ICONS[c]} {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#57534E]">
                  Price per Day (₹) *
                </label>
                <input
                  required
                  type="number"
                  placeholder="e.g. 2500"
                  className={inputClass}
                  value={formData.price_per_day}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      price_per_day: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#57534E]">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Mumbai, Maharashtra"
                className={inputClass}
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, location: e.target.value }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#57534E]">
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe the condition, specs, and rental terms..."
                className={inputClass}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#57534E]">
                  Contact Person Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Rajesh Kumar"
                  className={inputClass}
                  value={formData.contact_name}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      contact_name: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#57534E]">
                  Contact Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  className={inputClass}
                  value={formData.contact_phone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      contact_phone: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#57534E]">
                Equipment Photo
              </label>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-[#E7E5E0] rounded-2xl p-8 bg-[#FFFCF9] hover:border-[#EA580C] transition-colors cursor-pointer relative">
                {formData.image_url ? (
                  <img
                    src={formData.image_url}
                    alt="Preview"
                    className="h-40 object-contain rounded-xl"
                  />
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-[#FEF9F4] flex items-center justify-center mb-3">
                      <Upload className="text-[#EA580C]" size={22} />
                    </div>
                    <p className="text-sm font-semibold text-[#57534E]">
                      Click to upload photo
                    </p>
                    <p className="text-xs text-[#A8A29E] mt-1">
                      PNG, JPG up to 10MB
                    </p>
                  </>
                )}
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleImageUpload}
                  disabled={uploading}
                />
              </div>
              {uploading && (
                <p className="text-xs text-[#EA580C] font-medium">
                  Uploading image...
                </p>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-100">
                <AlertCircle size={14} /> {error}
              </div>
            )}
            {success && (
              <div className="flex items-center gap-2 rounded-xl bg-green-50 p-3 text-xs text-green-700 border border-green-100">
                <CheckCircle size={14} /> Equipment listed successfully!{" "}
                <a href="/vendor/dashboard" className="font-semibold underline">
                  View Dashboard →
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#EA580C] py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-all shadow-sm"
            >
              Submit Listing
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
