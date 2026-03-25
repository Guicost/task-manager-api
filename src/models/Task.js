import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  text: String,
  priority: String,
  category: String,
  userId: String,
});

export default mongoose.model("Task", taskSchema);