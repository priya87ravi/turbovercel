"use client";

import { useState } from "react";
import { JiraTask, IssueCategory, IssueStatus } from "@/store/useJiraStore";

interface EditTaskModalProps {
  task: JiraTask;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Omit<JiraTask, "id" | "key">>) => void;
}

export default function EditTaskModal({ task, onClose, onSave }: EditTaskModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [category, setCategory] = useState<IssueCategory>(task.category);
  const [status, setStatus] = useState<IssueStatus>(task.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(task.id, {
      title: title.trim(),
      description,
      category,
      status,
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-slate-200"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
            {task.key}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-semibold text-slate-600">
            Title
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-normal text-slate-800"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-600">
            Description
            <textarea
              rows={3}
              placeholder="Add acceptance criteria or notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-normal text-slate-800"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold text-slate-600">
              Category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as IssueCategory)}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-normal bg-white"
              >
                <option value="Frontend">Frontend</option>
                <option value="DevOps">DevOps</option>
                <option value="Cloud">Cloud</option>
              </select>
            </label>

            <label className="block text-xs font-semibold text-slate-600">
              Status
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as IssueStatus)}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-normal bg-white"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
