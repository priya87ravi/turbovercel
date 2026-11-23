"use client";

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  category: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Build Next.js + Tailwind UI", category: "Frontend", completed: true },
    { id: 2, title: "Connect .NET Web API", category: "Backend", completed: false },
    { id: 3, title: "Push project to GitHub", category: "DevOps", completed: false },
  ]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Frontend");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: input.trim(), category, completed: false },
    ]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6 border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800">Developer Sprint Board</h1>
        <p className="text-sm text-slate-500 mb-6">
          Built with React, Next.js App Router & Tailwind CSS
        </p>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new learning goal..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-slate-700 bg-white"
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Cloud">Cloud</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200"
            >
              <div
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => {}}
                  className="w-4 h-4 accent-blue-600"
                />
                <span
                  className={`font-medium ${
                    task.completed ? "line-through text-slate-400" : "text-slate-800"
                  }`}
                >
                  {task.title}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  {task.category}
                </span>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-xs text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
