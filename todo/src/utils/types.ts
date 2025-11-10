import React from "react";

export type TaskPriority = "Low" | "Mid" | "High";

export interface Task {
  id: number;
  title: string;
  date: string;
  priority: TaskPriority;
  isCompleted: boolean;
}

export interface FieldValuesType {
  title: string;
  priority?: TaskPriority;
  date: string;
}