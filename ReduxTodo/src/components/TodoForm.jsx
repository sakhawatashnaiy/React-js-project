import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo, editTodo } from "../features/todos/todoSlice";

const TodoForm = ({ editId, setEditId, editText }) => {
  const [input, setInput] = useState(editText || "");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editId) {
      dispatch(editTodo({ id: editId, text: input }));
      setEditId(null);
    } else {
      dispatch(addTodo(input));
    }
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your todo..."
        className="flex-1 border border-gray-300 rounded-l-lg px-3 py-2 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition"
      >
        {editId ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
