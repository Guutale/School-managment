import mongoose from "mongoose";
import Teacher from "../models/teacher.model.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/teachers
export const getTeachers = async (req, res) => {
  const teachers = await Teacher.find();
  res.status(200).json({ success: true, data: teachers });
};

// GET /api/teachers/:id
export const getTeacher = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const teacher = await Teacher.findById(id);
  if (!teacher) return res.status(404).json({ success: false, message: "Teacher not found" });

  res.status(200).json({ success: true, data: teacher });
};

// POST /api/teachers
export const createTeacher = async (req, res) => {
  const { fullName, email, phone } = req.body;

  if (!fullName || !email || !phone) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const exists = await Teacher.findOne({ email: email.toLowerCase().trim() });
  if (exists) return res.status(409).json({ success: false, message: "Email already exists" });

  const newTeacher = await Teacher.create({
    fullName,
    email: email.toLowerCase().trim(),
    phone: String(phone),
  });

  res.status(201).json({ success: true, data: newTeacher });
};

// PUT /api/teachers/:id
export const updateTeacher = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const patch = { ...req.body };
  if (patch.email) patch.email = patch.email.toLowerCase().trim();
  if (patch.phone) patch.phone = String(patch.phone);

  const updated = await Teacher.findByIdAndUpdate(id, patch, { new: true });
  if (!updated) return res.status(404).json({ success: false, message: "Teacher not found" });

  res.status(200).json({ success: true, data: updated });
};

// DELETE /api/teachers/:id
export const deleteTeacher = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const deleted = await Teacher.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ success: false, message: "Teacher not found" });

  res.status(200).json({ success: true, message: "Deleted" });
};