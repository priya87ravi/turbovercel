import { create } from "zustand";
import { persist } from "zustand/middleware";

export type IssueStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type IssueCategory = "Frontend" | "DevOps" | "Cloud";
export type FilterCategory = "ALL" | IssueCategory;

export interface JiraTask {
  id: string;
  key: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
}

interface JiraState {
  tasks: JiraTask[];
  selectedCategory: FilterCategory;
  setSelectedCategory: (category: FilterCategory) => void;
  addTask: (title: string, category: IssueCategory, description?: string) => void;
  updateTask: (id: string, updates: Partial<Omit<JiraTask, "id" | "key">>) => void;
  moveTask: (id: string, newStatus: IssueStatus) => void;
  deleteTask: (id: string) => void;
}

export const useJiraStore = create<JiraState>()(
  persist(
    (set) => ({
      tasks: [
        {
          id: "1",
          key: "JIRA-101",
          title: "Build Next.js + Tailwind UI",
          description: "Set up responsive 3-column Kanban layout with Tailwind CSS.",
          category: "Frontend",
          status: "DONE",
        },
        {
          id: "2",
          key: "JIRA-102",
          title: "Configure CI/CD Pipeline",
          description: "Automate Jest unit tests on every GitHub push.",
          category: "DevOps",
          status: "IN_PROGRESS",
        },
        {
          id: "3",
          key: "JIRA-103",
          title: "Deploy API to AWS",
          description: "Host containerized .NET backend and connect environment variables.",
          category: "Cloud",
          status: "TODO",
        },
      ],
      selectedCategory: "ALL",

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
