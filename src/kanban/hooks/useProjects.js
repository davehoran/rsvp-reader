import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '../db.js';

export function useProjects() {
  const projects = useLiveQuery(() =>
    db.projects.orderBy('order').toArray(),
    [], []
  );

  const addProject = useCallback(async (name) => {
    const count = await db.projects.count();
    return db.projects.add({ name, order: count, createdAt: Date.now() });
  }, []);

  const renameProject = useCallback(async (id, name) => {
    await db.projects.update(id, { name });
  }, []);

  const deleteProject = useCallback(async (id) => {
    await db.transaction('rw', db.projects, db.tasks, async () => {
      await db.tasks.where('projectId').equals(id).delete();
      await db.projects.delete(id);
    });
  }, []);

  return { projects, addProject, renameProject, deleteProject };
}
