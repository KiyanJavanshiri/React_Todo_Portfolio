import React from "react";

type TaskPriority = "Low" | "Mid" | "High";

export interface Task {
  id: number;
  title: string;
  description: string;
  date: Date;
  isCompleted: boolean;
  priority: TaskPriority;
}
