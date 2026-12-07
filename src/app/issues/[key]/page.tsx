"use client";

import { Suspense, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useJiraStore } from "@/store/useJiraStore";

function IssueDetailContent() {
  const params = useParams<{ key: string }>();
  const tasks = useJiraStore((state) => state.tasks);
  const fetchTasks = useJiraStore((state) => state.fetchTasks);

  useEffect(() => {
    if (tasks.length === 0) fetchTasks();
  }, [tasks.length, fetchTasks]);

  const issue = tasks.find((t) => t.key === params.key);

  if (!issue) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-500 mb-4">Loading or issue not found...</p>
        <Link href="/backlog" className="text-blue-600 font-semibold hover:underline">
          ← Back to Backlog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 rounded bg-blue-50 text-blue-600 font-mono text-xs font-bold">
          {issue.key}
        </span>
        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
          {issue.status}
        </span>
      </div>

      <h1 className="text-2xl font-bold text-slate-800 mb-3">{issue.title}</h1>
      <p className="text-slate-600 text-sm leading-relaxed mb-6">
        {issue.description || "No description provided for this ticket."}
      </p>

      <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-500">
        <span>Category: <strong className="text-slate-700">{issue.category}</strong></span>
        <span>Reporter: <strong className="text-slate-700">{issue.reporter}</strong></span>
      </div>

      <div className="mt-6 flex gap-4">
        <Link href="/" className="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg">
          ← Sprint Board
        </Link>
        <Link href="/backlog" className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg">
          View Backlog
        </Link>
      </div>
    </div>
  );
}

export default function IssueDetailPage() {
  return (
    <main className="max-w-2xl mx-auto py-10 px-4">
      <Suspense fallback={<div className="text-center text-slate-500 py-8">Loading ticket details...</div>}>
        <IssueDetailContent />
      </Suspense>
    </main>
  );
}
