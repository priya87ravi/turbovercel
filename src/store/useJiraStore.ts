import { create } from "zustand";
import { persist } from "zustand/middleware";
import { JiraTask, IssueCategory, IssueStatus } from "@/lib/mockDB";
export type { JiraTask, IssueCategory, IssueStatus };
export type FilterCategory = "ALL" | IssueCategory;
export interface User {
  name: string;
  email: string;
  role: string;
}

interface JiraState {
  user: User | null;
  tasks: JiraTask[];
  selectedCategory: FilterCategory;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  setSelectedCategory: (category: FilterCategory) => void;
  fetchTasks: () => Promise<void>;
  addTask: (title: string, category: IssueCategory, description?: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Omit<JiraTask, "id" | "key">>) => Promise<void>;
  moveTask: (id: string, newStatus: IssueStatus) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useJiraStore = create<JiraState>()(
  persist(
    (set, get) => ({
      user: null,
      tasks: [],
      selectedCategory: "ALL",

      login: (email, password) => {
        if (email.trim().toLowerCase() === "priya@example.com" && password === "Password123!") {
          set({
            user: { name: "Priyadarshini", email: "priya@example.com", role: "Full Stack Lead" },
          });
          return true;
        }
        return false;
      },

      logout: () => set({ user: null }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),

      fetchTasks: async () => {
        const res = await fetch("/api/issues");
        if (res.ok) {
          const data = await res.json();
          set({ tasks: data });
        }
      },

      addTask: async (title, category, description = "") => {
        const res = await fetch("/api/issues", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            category,
            description,
            reporter: get().user?.name || "Priya",
          }),
        });
        if (res.ok) {
          const created = await res.json();
          set((state) => ({ tasks: [...state.tasks, created] }));
        }
      },

      updateTask: async (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        }));
        await fetch(`/api/issues/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
      },

      moveTask: async (id, newStatus) => {
        await get().updateTask(id, { status: newStatus });
      },

      deleteTask: async (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
        await fetch(`/api/issues/${id}`, { method: "DELETE" });
      },
    }),
    {
      name: "jira-auth-storage",
      partialize: (state) => ({ user: state.user }), // Persist login session; tasks come from API
    }
  )
);


