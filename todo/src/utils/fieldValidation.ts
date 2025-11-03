import type { FieldValuesType } from "./types.ts";

export const fieldValidation = (
    name: keyof FieldValuesType,
    value: string
  ): string | undefined => {
    switch (name) {
      case "title":
        if (value.trim().length === 0 || value.trim().length > 40) {
          return "Add symbols between 1 - 40";
        }
        return;
      case "priority":
        if (!value) {
          return "Choose task priority";
        }
        return;
      case "date":
        if (!value) {
          return "Choose date of your task";
        }
        return;
    }
  };