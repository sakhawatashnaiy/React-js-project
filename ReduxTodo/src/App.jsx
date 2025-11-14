 import React from 'react'
import TodoList from './features/todos/TodoList.jsx'


const App = () => {
return (
<div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
<h1 className="text-3xl font-bold mb-6 text-gray-800">Redux Todo App</h1>
<TodoList />
</div>
)
}


export default App