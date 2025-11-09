import React, { useState } from "react";

export default function TodoTracker() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  function handleAdd() {
    if (task.trim() === "") {
      window.alert("Enter a task");
      return;
    }

    const newTodo = {
      id: Date.now(),
      task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function handleRemove(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <div className="flex flex-col justify-center items-center text-center p-6">
      <p className="text-black text-3xl py-7 font-bold">📝 My Todo Tracker</p>

      {/* Input Section */}
      <div className="flex gap-2 mb-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Input a task..."
          type="text"
          className="w-60 border border-gray-300 focus:ring-2 rounded-md focus:ring-blue-500 py-1 px-2"
        />
        <button
          onClick={handleAdd}
          className="border-none rounded-md bg-green-500 hover:bg-green-600 text-white px-4 py-2 transition duration-200"
        >
          Add
        </button>
      </div>

      {/* Filter Section (non-functional placeholder) */}
      <div className="flex justify-center mb-4">
        <select className="border border-gray-600 rounded-md bg-gray-100 px-3 py-1">
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Todo Table */}
      {todos.length === 0 ? (
        <p className="text-gray-500 italic">No task yet, add one!</p>
      ) : (
        <table className="border border-gray-400 rounded-md w-4/5 text-left shadow-md">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 border">#</th>
              <th className="p-3 border">Task</th>
              <th className="p-3 border text-center">Status</th>
              <th className="p-3 border text-center">Action</th>
            </tr>
          </thead>
          <tbody className="[&>tr:nth-child(even)]:bg-gray-100 [&>tr:nth-child(odd)]:bg-white">
            {todos.map((todo, index) => (
              <tr
                key={todo.id}
                className="hover:bg-gray-200 transition duration-150"
              >
                <td className="p-3 border text-center">{index + 1}</td>
                <td
                  className={`p-3 border ${
                    todo.completed ? "line-through text-gray-500" : "text-gray-800"
                  }`}
                >
                  {todo.task}
                </td>
                <td className="p-3 border text-center">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-4 h-4 text-green-600 cursor-pointer"
                  />
                </td>
                <td className="p-3 border text-center">
                  <button
                    onClick={() => handleRemove(todo.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
