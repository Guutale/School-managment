import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },       
    gradeLevel: { type: String, required: true, trim: true }, 
    year: { type: Number, required: true },                   
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Class", classSchema);