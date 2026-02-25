import { Router } from "express";
import {
  getClasses,
  getClass,
  createClass,
  assignTeacher,
  deleteClass,
} from "../controllers/class.controlle.js";

const router = Router();

router.get("/", getClasses);
router.get("/:id", getClass);
router.post("/", createClass);
router.patch("/:id/assign-teacher", assignTeacher);
router.delete("/:id", deleteClass);

export default router;