import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    product: { type: String, trim: true, maxlength: 120 },
    quantity: { type: String, trim: true, maxlength: 80 },
    message: { type: String, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  },
  { timestamps: true }
);

inquirySchema.index({ createdAt: -1 });

export default mongoose.model("Inquiry", inquirySchema);
