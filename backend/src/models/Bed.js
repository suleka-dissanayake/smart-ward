import mongoose, { Schema } from "mongoose";

const BedSchema = new Schema(
  {
    ward: { type: Schema.Types.ObjectId, ref: "Ward", required: true, index: true },
    bedNumber: { type: String, required: true, trim: true },
    isOccupied: { type: Boolean, default: false },
    patientId: { type: Schema.Types.ObjectId, ref: "Patient" },
  },
  { timestamps: true }
);

BedSchema.index({ ward: 1, bedNumber: 1 }, { unique: true });

export default mongoose.model("Bed", BedSchema);
