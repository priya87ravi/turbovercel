// src/components/Board.tsx
"use client";

import { useBoardStore, TaskStatus } from "@/store/useBoardStore";

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "DONE", title: "Done" },
];

export default function Board() {
  // Pull reactive state and actions directly from Zustand
  const issues = useBoardStore((state) => state.issues);
  const searchQuery = useBoardStore((state) => state.searchQuery);
  const moveIssue = useBoardStore((state) => state.moveIssue);

  // Filter issues live based on the search bar
  const filteredIssues = issues.filter(
    (issue) =>
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.key.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Drag-and-Drop Handlers
  const handleDragStart = (e: React.DragEvent, issueId: string) => {
    e.dataTransfer.setData("issueId", issueId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Required to allow dropping
  };

  const handleDrop = (e: React.DragEvent, targetStatus: TaskStatus) => {
    e.preventDefault();
    const issueId = e.dataTransfer.getData("issueId");
    if (issueId) {
      moveIssue(issueId, targetStatus);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map((column) => {
        const columnIssues = filteredIssues.filter((i) => i.status === column.id);

        return (
          <div
            key={column.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
            className="bg-slate-100 rounded-xl p-4 min-h-[420px] border border-slate-200"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {column.title}
              </h2>
              <span className="text-xs font-semibold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                {columnIssues.length}
              </span>
            </div>

            {/* Draggable Issue Cards */}
            <div className="space-y-3">
              {columnIssues.map((issue) => (
                <div
                  key={issue.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, issue.id)}
                  className="bg-white p-3.5 rounded-lg shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing hover:border-blue-400 transition"
                >
                  <p className="text-sm font-medium text-slate-800 mb-3">
                    {issue.title}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-500">{issue.key}</span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                      {issue.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
