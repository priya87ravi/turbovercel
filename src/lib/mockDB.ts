export type IssueStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type IssueCategory = "Frontend" | "DevOps" | "Cloud";

export interface JiraTask {
  id: string;
  key: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
  reporter: string;
}

export let dbTasks: JiraTask[] = [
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
];

export function setDbTasks(updated: JiraTask[]) {
  dbTasks = updated;
}
