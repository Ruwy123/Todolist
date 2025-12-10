import { model, models, Schema } from "mongoose";

const TaskItemSchema = new Schema(
  {
    task: { type: String, required: true },
    isCompleted: { type: Boolean, required: true },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);
const TaskItem = models.TaskItem || model("TaskItem", TaskItemSchema);

export default TaskItem;
