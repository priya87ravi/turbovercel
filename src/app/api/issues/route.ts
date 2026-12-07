import { NextResponse } from "next/server";
import { dbTasks, setDbTasks, JiraTask } from "@/lib/mockDB";

export async function GET() {
  return NextResponse.json(dbTasks);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const newTask: JiraTask = {
    id: crypto.randomUUID(),
    key: `JIRA-${100 + dbTasks.length + 1}`,
    title: body.title.trim(),
    description: body.description || "",
    category: body.category || "Frontend",
    status: "TODO",
    reporter: body.reporter || "Priya",
  };

  setDbTasks([...dbTasks, newTask]);
  return NextResponse.json(newTask, { status: 201 });
}
