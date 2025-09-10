import { create } from "zustand";

export interface Todo {
  id: number;
  text: string;
}

interface TodoState {
  todos: Todo[];
  add: (text: string) => void;
  remove: (id: number) => void;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  add: (text) =>
    set((state) => ({
      todos: [...state.todos, { id: Date.now(), text }],
    })),
  remove: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
}));
