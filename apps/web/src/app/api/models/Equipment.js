import mongoose from "mongoose";

const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, required: true },
  location: { type: String },
  price_per_day: { type: Number, required: true },
  image_url: { type: String },
  status: { type: String, default: "available" },
  owner_id: { type: String }, // For now, simple string
  created_at: { type: Date, default: Date.now },
});

export default mongoose.models.Equipment || mongoose.model("Equipment", EquipmentSchema);
