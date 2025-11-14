import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearCompleted } from './todoSlice.js'
import TodoForm from '../../components/TodoForm.jsx'
import TodoItem from '../../components/TodoItem.jsx'


const TodoList = () => {
const todos = useSelector((state) => state.todos)
const dispatch = useDispatch()
const [editId, setEditId] = useState(null)
const [editText, setEditText] = useState('')


return (
<div className="w-full max-w-md bg-white p-4 rounded-2xl shadow-md">
<TodoForm editId={editId} setEditId={setEditId} editText={editText} />


<ul className="space-y-2">
{todos.map((todo) => (
<TodoItem key={todo.id} todo={todo} setEditId={setEditId} setEditText={setEditText} />
))}
</ul>


{todos.length > 0 && (
<button
onClick={() => dispatch(clearCompleted())}
className="w-full mt-4 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
>
Clear Completed
</button>
)}
</div>
)
}


export default TodoList