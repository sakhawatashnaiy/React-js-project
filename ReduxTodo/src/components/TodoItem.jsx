import React from 'react'
import { useDispatch } from 'react-redux'
import { toggleTodo, deleteTodo } from '../features/todos/todoSlice.js'


const TodoItem = ({ todo, setEditId, setEditText }) => {
const dispatch = useDispatch()


return (
<li
className={`flex justify-between items-center p-2 border rounded-lg ${
todo.completed ? 'bg-green-100 line-through' : 'bg-gray-50'
}`}
>
<span
onClick={() => dispatch(toggleTodo(todo.id))}
className="flex-1 cursor-pointer px-2"
>
{todo.text}
</span>
<div className="flex gap-2">
<button
onClick={() => {
setEditId(todo.id)
setEditText(todo.text)
}}
className="text-yellow-500 hover:text-yellow-600"
>✏️</button>
<button
onClick={() => dispatch(deleteTodo(todo.id))}
className="text-red-500 hover:text-red-600"
>🗑️</button>
</div>
</li>
)
}


export default TodoItem