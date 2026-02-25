import mongoose from "mongoose";
import Student from "../models/student.model.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/students
export const getStudents = async (req, res) => {
  const students = await Student.find().populate("classId", "name gradeLevel year");
  res.status(200).json({ success: true, data: students });
};

// GET /api/students/:id
export const getStudent = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const student = await Student.findById(id).populate("classId", "name gradeLevel year");
  if (!student) return res.status(404).json({ success: false, message: "Student not found" });

  res.status(200).json({ success: true, data: student });
};

// POST /api/students
export const createStudent = async (req, res) => {
  const { fullName, phone, address, classId } = req.body;

  if (!fullName || !phone || !address) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  if (classId && !isValidId(classId)) {
    return res.status(400).json({ success: false, message: "Invalid classId" });
  }

  const newStudent = await Student.create({
    fullName,
    phone: String(phone),
    address,
    classId: classId || null,
  });

  res.status(201).json({ success: true, data: newStudent });
};

// PUT /api/students/:id
export const updateStudent = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const patch = { ...req.body };
  if (patch.phone) patch.phone = String(patch.phone);

  if (patch.classId && !isValidId(patch.classId)) {
    return res.status(400).json({ success: false, message: "Invalid classId" });
  }

  const updated = await Student.findByIdAndUpdate(id, patch, { new: true });
  if (!updated) return res.status(404).json({ success: false, message: "Student not found" });

  res.status(200).json({ success: true, data: updated });
};

// DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const deleted = await Student.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ success: false, message: "Student not found" });

  res.status(200).json({ success: true, message: "Deleted" });
};