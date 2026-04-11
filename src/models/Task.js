import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  done: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ["baixa", "média", "alta"],
    default: "baixa"
  }
});

export default mongoose.model("Task", taskSchema);