"use client";

import { useState } from "react";
import { useJiraStore } from "@/store/useJiraStore";

export default function LoginScreen() {
  const [email, setEmail] = useState("priya@example.com");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");
  const login = useJiraStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const success = login(email, password);
    if (!success) {
      setError("Invalid email or password. Use priya@example.com / Password123!");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md border border-slate-200 max-w-md w-full p-8">
        <div className="mb-6 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            Jira Workspace
          </span>
          <h1 className="text-2xl font-bold text-slate-800">Sign in to Sprint Board</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage issues, filter workflows, and track progress
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-semibold text-slate-600">
            Work Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm font-normal text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-600">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm font-normal text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
            Demo Login: <span className="font-mono text-slate-600">priya@example.com</span> /{" "}
            <span className="font-mono text-slate-600">Password123!</span>
          </p>
        </div>
      </div>
    </main>
  );
}
