import mongoose, { Schema, Document } from "mongoose";

export interface ITransaction extends Document {
  user: mongoose.Types.ObjectId;
  type: "income" | "expense";
  amount: number;
  category?: string;
  date: Date;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    amount: { type: Number, required: true, min: 0 },
    category: { type: String, trim: true },
    date: { type: Date, required: true },
    note: { type: String, trim: true },
  },
  { timestamps: true },
);

transactionSchema.index({ user: 1, date: -1 });

export default mongoose.model<ITransaction>("Transaction", transactionSchema);
