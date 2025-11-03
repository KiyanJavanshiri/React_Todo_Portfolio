import React from "react";

export type TaskPriority = "Low" | "Mid" | "High";

export interface Task {
  id: number;
  title: string;
  description: string;
  date: Date;
  isCompleted: boolean;
  priority: TaskPriority;
}

export interface FieldValuesType {
  title: string;
  priority?: TaskPriority;
  date: string;
}