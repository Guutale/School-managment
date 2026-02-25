import mongoose from "mongoose";
import ClassModel from "../models/class.model.js";
import Teacher from "../models/teacher.model.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/classes
export const getClasses = async (req, res) => {
  const classes = await ClassModel.find().populate("teacherId", "fullName email");
  res.status(200).json({ success: true, data: classes });
};

// GET /api/classes/:id
export const getClass = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const cls = await ClassModel.findById(id).populate("teacherId", "fullName email");
  if (!cls) return res.status(404).json({ success: false, message: "Class not found" });

  res.status(200).json({ success: true, data: cls });
};

// POST /api/classes
export const createClass = async (req, res) => {
  const { name, gradeLevel, year, teacherId } = req.body;

  if (!name || !gradeLevel || !year) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  if (teacherId) {
    if (!isValidId(teacherId)) {
      return res.status(400).json({ success: false, message: "Invalid teacherId" });
    }
    const t = await Teacher.findById(teacherId);
    if (!t) return res.status(404).json({ success: false, message: "Teacher not found" });
  }

  const newClass = await ClassModel.create({
    name,
    gradeLevel,
    year: Number(year),
    teacherId: teacherId || null,
  });

  res.status(201).json({ success: true, data: newClass });
};

// PATCH /api/classes/:id/assign-teacher
export const assignTeacher = async (req, res) => {
  const { id } = req.params;
  const { teacherId } = req.body;

  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid class id" });
  if (!teacherId || !isValidId(teacherId)) {
    return res.status(400).json({ success: false, message: "Invalid teacherId" });
  }

  const t = await Teacher.findById(teacherId);
  if (!t) return res.status(404).json({ success: false, message: "Teacher not found" });

  const updated = await ClassModel.findByIdAndUpdate(id, { teacherId }, { new: true });
  if (!updated) return res.status(404).json({ success: false, message: "Class not found" });

  res.status(200).json({ success: true, data: updated });
};

// DELETE /api/classes/:id
export const deleteClass = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid id" });

  const deleted = await ClassModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ success: false, message: "Class not found" });

  res.status(200).json({ success: true, message: "Deleted" });
};