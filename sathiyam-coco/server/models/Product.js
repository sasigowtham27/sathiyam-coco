import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    art: { type: String, enum: ["block", "bag", "fibre", "chips", "disc"], default: "block" },
    image: String,
    caption: String,
    menu: { group: String, label: String },
    tagline: String,
    features: [String],
    highlights: [{ v: String, l: String, _id: false }],
    uses: [String],
    specs: { type: Map, of: String },
    active: { type: Boolean, default: true },
    hidden: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
