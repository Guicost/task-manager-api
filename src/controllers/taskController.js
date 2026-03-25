import Task from "../models/Task.js";
import { analyzeTask } from "../services/aiService.js";

export const createTask = async (req, res) => {
  const { text } = req.body;

  const analysis = analyzeTask(text);

  const task = await Task.create({
    text,
    ...analysis,
    userId: req.userId,
  });

  res.json(task);
};

export const getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.userId });
  res.json(tasks);
};

export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deletado" });
};