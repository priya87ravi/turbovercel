import { create } from "zustand";
import { persist } from "zustand/middleware";

export type IssueStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type IssueCategory = "Frontend" | "DevOps" | "Cloud";
export type FilterCategory = "ALL" | IssueCategory;

export interface User {
  name: string;
  email: string;
  role: string;
}

export interface JiraTask {
  id: string;
  key: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
  reporter: string;
}

interface JiraState {
  user: User | null;
  tasks: JiraTask[];
  selectedCategory: FilterCategory;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  setSelectedCategory: (category: FilterCategory) => void;
  addTask: (title: string, category: IssueCategory, description?: string) => void;
  updateTask: (id: string, updates: Partial<Omit<JiraTask, "id" | "key">>) => void;
  moveTask: (id: string, newStatus: IssueStatus) => void;
  deleteTask: (id: string) => void;
}

export const useJiraStore = create<JiraState>()(
  persist(
    (set, get) => ({
      user: null,
      tasks: [
        {
          id: "1",
          key: "JIRA-101",
          title: "Build Next.js + Tailwind UI",
          description: "Set up responsive 3-column Kanban layout with Tailwind CSS.",
          category: "Frontend",
          status: "DONE",
          reporter: "Priya",
        },
        {
          id: "2",
          key: "JIRA-102",
          title: "Configure CI/CD Pipeline",
          description: "Automate Playwright tests on every GitHub push.",
          category: "DevOps",
          status: "IN_PROGRESS",
          reporter: "Priya",
        },
        {
          id: "3",
          key: "JIRA-103",
          title: "Deploy API to AWS",
          description: "Host containerized .NET backend and connect environment variables.",
          category: "Cloud",
          status: "TODO",
          reporter: "Priya",
        },
      ],
      selectedCategory: "ALL",

      login: (email, password) => {
        // Demo credentials check (you can add more users here)
        if (email.trim().toLowerCase() === "priya@example.com" && password === "Password123!") {
          set({
            user: {
              name: "Priyadarshini",
              email: "priya@example.com",
              role: "Frontend Developer",
            },
          });
          return true;
        }
        return false;
      },

      logout: () => set({ user: null }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),

      addTask: (title, category, description = "") =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              key: `JIRA-${100 + state.tasks.length + 1}`,
              title,
              description,
              category,
              status: "TODO",
              reporter: get().user?.name || "Guest",
            },
          ],
        })),

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        })),

      moveTask: (id, newStatus) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, status: newStatus } : task
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
    }),
    { name: "jira-kanban-storage" }
  )
);
