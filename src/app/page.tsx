"use client";

import { useState, useEffect } from "react";
import { useJiraStore, IssueCategory, IssueStatus, FilterCategory } from "@/store/useJiraStore";
import { JiraTask } from "@/lib/mockDB";
import EditTaskModal from "../components/EditTaskModal";
import LoginScreen from "@/components/login";
import Link from "next/link";


const COLUMNS: { id: IssueStatus; title: string; accent: string }[] = [
  { id: "TODO", title: "To Do", accent: "border-t-slate-400" },
  { id: "IN_PROGRESS", title: "In Progress", accent: "border-t-blue-500" },
  { id: "DONE", title: "Done", accent: "border-t-emerald-500" },
];

const FILTERS: FilterCategory[] = ["ALL", "Frontend", "DevOps", "Cloud"];

const CATEGORY_COLORS: Record<IssueCategory, string> = {
  Frontend: "bg-purple-100 text-purple-700",
  DevOps: "bg-amber-100 text-amber-800",
  Cloud: "bg-sky-100 text-sky-700",
};

export default function JiraBoardPage() {
  const user = useJiraStore((state) => state.user);
const logout = useJiraStore((state) => state.logout);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<IssueCategory>("Frontend");
  const [draggedOverCol, setDraggedOverCol] = useState<IssueStatus | null>(null);
  const [editingTask, setEditingTask] = useState<JiraTask | null>(null);
  const [mounted, setMounted] = useState(false);

  const tasks = useJiraStore((state) => state.tasks);
  const selectedCategory = useJiraStore((state) => state.selectedCategory);
  const setSelectedCategory = useJiraStore((state) => state.setSelectedCategory);
  const addTask = useJiraStore((state) => state.addTask);
  const updateTask = useJiraStore((state) => state.updateTask);
  const moveTask = useJiraStore((state) => state.moveTask);
  const deleteTask = useJiraStore((state) => state.deleteTask);

// Inside JiraBoardPage():
const fetchTasks = useJiraStore((state) => state.fetchTasks);

useEffect(() => {
  setMounted(true);
  fetchTasks(); // Loads initial tasks from GET /api/issues
}, [fetchTasks]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim(), category);
    setTitle("");
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const handleDragOver = (e: React.DragEvent, status: IssueStatus) => {
    e.preventDefault();
    setDraggedOverCol(status);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: IssueStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) moveTask(taskId, targetStatus);
    setDraggedOverCol(null);
  };

  const visibleTasks =
    selectedCategory === "ALL"
      ? tasks
      : tasks.filter((t) => t.category === selectedCategory);

  if (!mounted) return null;
  if (!user) {
  return <LoginScreen />;
}

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 mb-8">
          <div className="flex items-center justify-between mb-5">
  <div>
    <h1 className="text-2xl font-bold text-slate-800">Jira Sprint Board</h1>
    <p className="text-sm text-slate-500">
      Logged in as <span className="font-semibold text-slate-700">{user.name}</span> ({user.role})
    </p>
  </div>
  <button
    onClick={logout}
    className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-lg transition cursor-pointer"
  >
    Sign Out
  </button>
</div>
          <p className="text-sm text-slate-500 mb-5">
            Drag cards across columns, filter by category, or click any card to edit
          </p>

          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="text"
              placeholder="Enter issue title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as IssueCategory)}
              className="px-4 py-2.5 border border-slate-300 rounded-lg text-slate-700 bg-white font-medium"
            >
              <option value="Frontend">Frontend</option>
              <option value="DevOps">DevOps</option>
              <option value="Cloud">Cloud</option>
            </select>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition cursor-pointer"
            >
              + Add Issue
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
            <span className="text-xs font-semibold uppercase text-slate-400 mr-1">
              Filter:
            </span>
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedCategory(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === filter
                    ? "bg-slate-800 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter === "ALL" ? "All Issues" : filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLUMNS.map((col) => {
            const columnTasks = visibleTasks.filter((t) => t.status === col.id);
            const isOver = draggedOverCol === col.id;

            return (
              <div
                key={col.id}
                onDragOver={(e) => handleDragOver(e, col.id)}
                onDragLeave={() => setDraggedOverCol(null)}
                onDrop={(e) => handleDrop(e, col.id)}
                className={`bg-slate-200/70 rounded-xl p-4 min-h-[420px] border-t-4 ${col.accent} transition-colors ${
                  isOver ? "bg-blue-50 ring-2 ring-blue-400" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {col.title}
                  </h2>
                  <span className="text-xs font-bold bg-white text-slate-700 px-2.5 py-0.5 rounded-full shadow-xs">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {columnTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      onClick={() => setEditingTask(task)}
                      className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 cursor-pointer hover:border-blue-400 transition group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="text-sm font-semibold text-slate-800 leading-snug">
                          {task.title}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTask(task.id);
                          }}
                          className="text-xs text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition"
                          title="Delete issue"
                        >
                          ✕
                        </button>
                      </div>

                      {task.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                          {task.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-slate-400">
                          {<Link
      href={`/issues/${task.key}`}
      onClick={(e) => e.stopPropagation()}
      className="font-mono font-medium text-blue-600 hover:underline"
    >
      {task.key}
    </Link>}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold ${
                            CATEGORY_COLORS[task.category]
                          }`}
                        >
                          {task.category}
                        </span>
                      </div>
                    </div>
                  ))}

                  {columnTasks.length === 0 && (
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-slate-400">
                      Drag & drop an issue here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={updateTask}
        />
      )}
    </main>
  );
}
