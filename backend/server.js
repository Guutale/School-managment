import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import studentRouter from "./routes/student.router.js";
import teacherRouter from "./routes/teacher.router.js";
import classRouter from "./routes/class.router.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));

// ✅ mount routers
app.use("/api/students", studentRouter);
app.use("/api/teachers", teacherRouter);
app.use("/api/classes", classRouter);

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`✅ server running: http://localhost:${PORT}`));
});