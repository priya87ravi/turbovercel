// src/store/useBoardStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface JiraIssue {
  id: string;
  key: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  assignee: string;
}

interface BoardState {
  issues: JiraIssue[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addIssue: (issue: Omit<JiraIssue, 'id' | 'key'>) => void;
  moveIssue: (issueId: string, targetStatus: TaskStatus, targetIndex?: number) => void;
  deleteIssue: (id: string) => void;
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      issues: [
        { id: '1', key: 'DEV-101', title: 'Implement JWT Auth', status: 'DONE', priority: 'HIGH', assignee: 'Priya' },
        { id: '2', key: 'DEV-102', title: 'Connect Zustand to Columns', status: 'IN_PROGRESS', priority: 'HIGH', assignee: 'Priya' },
        { id: '3', key: 'DEV-103', title: 'Write Unit Tests', status: 'TODO', priority: 'MEDIUM', assignee: 'Priya' },
      ],
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      addIssue: (newIssue) =>
        set((state) => ({
          issues: [
            ...state.issues,
            {
              ...newIssue,
              id: crypto.randomUUID(),
              key: `DEV-${100 + state.issues.length + 1}`,
            },
          ],
        })),

      moveIssue: (issueId, targetStatus, targetIndex) =>
        set((state) => {
          const movingIssue = state.issues.find((i) => i.id === issueId);
          if (!movingIssue) return state;

          // 1. Remove the dragged card from its old position
          const remaining = state.issues.filter((i) => i.id !== issueId);

          // 2. Update its column status
          const updatedIssue: JiraIssue = { ...movingIssue, status: targetStatus };

          // 3. Insert at the end of the list (or specific index if provided)
          if (targetIndex === undefined) {
            return { issues: [...remaining, updatedIssue] };
          }

          const updatedList = [...remaining];
          updatedList.splice(targetIndex, 0, updatedIssue);
          return { issues: updatedList };
        }),

      deleteIssue: (id) =>
        set((state) => ({
          issues: state.issues.filter((issue) => issue.id !== id),
        })),
    }),
    { name: 'jira-board-storage' }
  )
);
