import express from 'express';
import {
  getTasks,
  createTask,
  deleteTask,
  smartTask
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", createTask);
router.delete("/:id", deleteTask);

export default router;

router.post("/smart", smartTask);