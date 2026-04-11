import Task from "../models/Task.js";
import { generateTasks } from "../services/aiService.js";

export const smartTask = async (req, res) => {
  try {
    const text = req.body?.text || req.body;

    if (!text) {
      return res.status(400).json({ error: "Texto não enviado" });
    }

    const tasksFromAI = await generateTasks(text);

    const savedTasks = [];

    for (const item of tasksFromAI) {
      const task = await Task.create({
        title: item.task,
        priority: item.priority,
      });

      savedTasks.push(task);
    }

    return res.json(savedTasks);
  } catch (error) {
    console.error("smartTask error:", error);
    return res.status(500).json({ error: "Erro interno no smartTask" });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao criar task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    return res.json({ message: "Tarefa deletada" });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao deletar task" });
  }
};