import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load todos from localStorage", error);
    return [];
  }
};

const saveToLocalStorage = (state) => {
  try {
    localStorage.setItem("todos", JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save todos to localStorage", error);
  }
};

const todoSlice = createSlice({
  name: "todos",
  initialState: loadFromLocalStorage(),
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, completed: false });
      saveToLocalStorage(state);
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
      saveToLocalStorage(state);
    },
    deleteTodo: (state, action) => {
      const updated = state.filter((t) => t.id !== action.payload);
      saveToLocalStorage(updated);
      return updated;
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.text = text;
      saveToLocalStorage(state);
    },
    clearCompleted: (state) => {
      const updated = state.filter((t) => !t.completed);
      saveToLocalStorage(updated);
      return updated;
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } =
  todoSlice.actions;
export default todoSlice.reducer;
