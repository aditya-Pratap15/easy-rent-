import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

const MONGODB_URI = process.env.MONGODB_URI;

const EquipmentSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  location: String,
  price_per_day: Number,
  image_url: String,
  status: { type: String, default: "available" },
  created_at: { type: Date, default: Date.now },
});

const Equipment = mongoose.models.Equipment || mongoose.model("Equipment", EquipmentSchema);

const seedData = [
  {
    name: "JCB 3DX Backhoe Loader",
    description: "Versatile backhoe loader for construction and excavation.",
    category: "Construction",
    location: "Mumbai, Maharashtra",
    price_per_day: 5000,
    image_url: "https://images.unsplash.com/photo-1579412623023-ec91602dd942?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Diesel Generator 125kVA",
    description: "Reliable power backup for events and industrial use.",
    category: "Industrial",
    location: "Delhi, NCR",
    price_per_day: 3500,
    image_url: "https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "DJ Lighting Rig",
    description: "Complete professional lighting setup for weddings and parties.",
    category: "Events",
    location: "Bangalore, Karnataka",
    price_per_day: 2000,
    image_url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Portable Ultrasound Machine",
    description: "High-quality medical imaging equipment.",
    category: "Medical",
    location: "Chennai, Tamil Nadu",
    price_per_day: 8000,
    image_url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "High-End Workstation PC",
    description: "NVIDIA RTX 4090 workstation for video editing and 3D rendering.",
    category: "Tech",
    location: "Hyderabad, Telangana",
    price_per_day: 1500,
    image_url: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&q=80&w=400",
  }
];

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected.");

    console.log("Clearing existing equipment...");
    await Equipment.deleteMany({});

    console.log("Seeding data...");
    await Equipment.insertMany(seedData);

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

seed();
