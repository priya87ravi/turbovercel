import { describe, it, expect, beforeEach } from 'vitest';
import { useBoardStore } from '../store/useBoardStore';

describe('Jira Board Zustand Store', () => {
  beforeEach(() => {
    useBoardStore.setState({ issues: [], searchQuery: '' });
  });

  it('creates a new issue with an auto-generated PROJ key', () => {
    useBoardStore.getState().addIssue({
      title: 'Fix drag-and-drop lag',
      status: 'TODO',
      priority: 'MEDIUM',
      assignee: 'Priya',
    });

    const issues = useBoardStore.getState().issues;
    expect(issues).toHaveLength(1);
    expect(issues[0].key).toBe('DEV-101');
    expect(issues[0].status).toBe('TODO');
  });

  it('moves an issue from TODO to IN_PROGRESS', () => {
    useBoardStore.getState().addIssue({
      title: 'Write unit tests',
      status: 'TODO',
      priority: 'HIGH',
      assignee: 'Priya',
    });

    const issueId = useBoardStore.getState().issues[0].id;
    useBoardStore.getState().moveIssue(issueId, 'IN_PROGRESS');

    expect(useBoardStore.getState().issues[0].status).toBe('IN_PROGRESS');
  });
});
