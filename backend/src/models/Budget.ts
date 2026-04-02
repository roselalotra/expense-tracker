import mongoose, { Schema, Document } from "mongoose";

export interface IBudget extends Document {
  user: mongoose.Types.ObjectId;
  category: string;
  limit: number;
  createdAt: Date;
  updatedAt: Date;
}

const budgetSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: String, required: true, trim: true },
    limit: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

budgetSchema.index({ user: 1, category: 1 }, { unique: true });

export default mongoose.model<IBudget>("Budget", budgetSchema);
