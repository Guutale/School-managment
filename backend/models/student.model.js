import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);


