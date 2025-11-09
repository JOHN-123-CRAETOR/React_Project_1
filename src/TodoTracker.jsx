import React, { useState, useEffect } from "react";

export default function TodoTracker() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
      setTodos(savedTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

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

  const filteredTodos = todos.filter((todo) =>
    filter === "All"
      ? true
      : filter === "Completed"
      ? todo.completed
      : !todo.completed
  );

  function clearAll(){
    setTodos([]);
  }


  const total = todos.length;
  const taskCompleted = todos.filter((todo) => todo.completed).length;

  return (
    <div className="flex flex-col justify-center items-center text-center p-6">
      <p className="text-black text-3xl py-7 font-bold">📝 My Todo Tracker</p>

      <div className="flex flex-col gap-2 mb-4 w-full md:flex-row justify-center">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Input a task..."
          type="text"
          className="w-full sm:w-80 md:w-60 border border-gray-300 focus:ring-2 rounded-md focus:ring-blue-500 py-1 px-2"
        />
        <button
          onClick={handleAdd}
          className="border-none rounded-md bg-green-500 hover:bg-green-600 text-white px-3 py-1 transition duration-200"
        >
          Add
        </button>
      </div>

      <div className="flex justify-center mb-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-600 rounded-md bg-gray-100 px-3 py-1"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      {filteredTodos.length === 0 ? (
        <p className="text-gray-500 italic">No task yet, add one!</p>
      ) : (
        <table className="border border-gray-400 rounded-md w-full text-left shadow-mdv">
          <thead className="bg-gray-300">
            <tr>
              <th className="p-3 border">#</th>
              <th className="p-3 border">Task</th>
              <th className="p-3 border text-center">Status</th>
              <th className="p-3 border text-center">Action</th>
            </tr>
          </thead>
          <tbody className="[&>tr:nth-child(even)]:bg-gray-200 [&>tr:nth-child(odd)]:bg-white">
            {filteredTodos.map((todo, index) => (
              <tr
                key={todo.id}
                className="hover:bg-gray-200 transition duration-150"
              >
                <td className="p-3 border text-center">{index + 1}</td>
                <td
                  className={`p-3 border ${
                    todo.completed
                      ? "line-through text-gray-500"
                      : "text-gray-800"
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
        <div>
      {todos.length > 0 && (
        <div>
          <p className="m-6 font-bold">Total Task: {total} | Completed: {taskCompleted}</p>
          <button 
          onClick={clearAll}
          className="border-none bg-gray-400 rounded-md py-1 px-2 hover:bg-gray-500"> Clear All</button>
        </div>
      )}
       </div>
    </div>
  );

}
