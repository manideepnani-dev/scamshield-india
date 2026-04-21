import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  content: String,
  type: String,
  category: String,
  reportedBy: String
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);