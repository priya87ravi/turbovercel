import { beforeEach, describe, expect, it } from "vitest";
import { useJiraStore } from "../store/useJiraStore";

describe("useJiraStore", () => {
  beforeEach(() => {
    useJiraStore.setState({ tasks: [], selectedCategory: "ALL" });
  });

  it("adds a new task to TODO with an auto-generated JIRA key", () => {
    useJiraStore.getState().addTask("Setup Docker container", "DevOps");

    const tasks = useJiraStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0]).toMatchObject({
      key: "JIRA-101",
      title: "Setup Docker container",
      category: "DevOps",
      status: "TODO",
    });
  });

  it("moves a task between columns on drag-and-drop", () => {
    useJiraStore.getState().addTask("Deploy to AWS", "Cloud");
    const taskId = useJiraStore.getState().tasks[0].id;

    useJiraStore.getState().moveTask(taskId, "DONE");

    expect(useJiraStore.getState().tasks[0].status).toBe("DONE");
  });

  it("updates task title and description from the edit modal", () => {
    useJiraStore.getState().addTask("Initial Title", "Frontend");
    const taskId = useJiraStore.getState().tasks[0].id;

    useJiraStore.getState().updateTask(taskId, {
      title: "Updated Title",
      description: "Added modal support",
    });

    const updated = useJiraStore.getState().tasks[0];
    expect(updated.title).toBe("Updated Title");
    expect(updated.description).toBe("Added modal support");
  });

  it("updates the active category filter", () => {
    useJiraStore.getState().setSelectedCategory("Cloud");
    expect(useJiraStore.getState().selectedCategory).toBe("Cloud");
  });
});