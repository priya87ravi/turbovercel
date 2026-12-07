"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useJiraStore } from "@/store/useJiraStore";

export default function BacklogPage() {
  const tasks = useJiraStore((state) => state.tasks);
  const fetchTasks = useJiraStore((state) => state.fetchTasks);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <main className="max-w-5xl mx-auto py-10 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-800">Project Backlog</h1>
          <p className="text-sm text-slate-500">Click any issue key to open its dedicated route</p>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <th className="py-3 px-6">Key</th>
              <th className="py-3 px-6">Title</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50 transition">
                <td className="py-3.5 px-6 font-mono font-semibold text-blue-600">
                  <Link href={`/issues/${task.key}`} className="hover:underline">
                    {task.key}
                  </Link>
                </td>
                <td className="py-3.5 px-6 font-medium text-slate-800">{task.title}</td>
                <td className="py-3.5 px-6 text-slate-600">{task.category}</td>
                <td className="py-3.5 px-6">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
