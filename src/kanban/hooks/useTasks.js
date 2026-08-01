import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '../db.js';

export function useTasks() {
  const tasks = useLiveQuery(() =>
    db.tasks.orderBy('order').toArray(),
    [], []
  );

  const addTask = useCallback(async ({ projectId, timeframe, title, description, tags }) => {
    const count = await db.tasks.where({ projectId, timeframe }).count();
    return db.tasks.add({
      projectId,
      timeframe,
      title: title || 'Untitled task',
      description: description || '',
      tags: tags || [],
      completed: false,
      order: count,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  }, []);

  const updateTask = useCallback(async (id, patch) => {
    await db.tasks.update(id, { ...patch, updatedAt: Date.now() });
  }, []);

  const deleteTask = useCallback(async (id) => {
    await db.tasks.delete(id);
  }, []);

  const toggleComplete = useCallback(async (id, completed) => {
    await db.tasks.update(id, { completed, updatedAt: Date.now() });
  }, []);

  const moveTask = useCallback(async (id, { projectId, timeframe }) => {
    const count = await db.tasks.where({ projectId, timeframe }).count();
    await db.tasks.update(id, { projectId, timeframe, order: count, updatedAt: Date.now() });
  }, []);

  return { tasks, addTask, updateTask, deleteTask, toggleComplete, moveTask };
}
