import { NextResponse } from "next/server";
import { dbTasks, setDbTasks } from "@/lib/mockDB";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const updates = await request.json();

  const updatedList = dbTasks.map((t) =>
    t.id === id ? { ...t, ...updates } : t
  );
  setDbTasks(updatedList);

  const updatedItem = updatedList.find((t) => t.id === id);
  return NextResponse.json(updatedItem);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  setDbTasks(dbTasks.filter((t) => t.id !== id));
  return NextResponse.json({ deleted: true });
}
