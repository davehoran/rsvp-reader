import { useState, useCallback, useMemo } from 'react';
import { useSettings } from '../../contexts/SettingsContext.jsx';
import { useProjects } from '../hooks/useProjects.js';
import { useTasks } from '../hooks/useTasks.js';
import { TIMEFRAMES } from '../db.js';
import ProjectHeader from './ProjectHeader.jsx';
import TaskCard from './TaskCard.jsx';
import TaskDetailModal from './TaskDetailModal.jsx';

export default function BoardView() {
  const { settings, update } = useSettings();
  const { projects, addProject, renameProject, deleteProject } = useProjects();
  const { tasks, addTask, updateTask, deleteTask, toggleComplete, moveTask } = useTasks();

  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [hoverCell, setHoverCell] = useState(null);
  const [modalState, setModalState] = useState(null); // { task, defaultProjectId, defaultTimeframe } | null

  const tasksByCell = useMemo(() => {
    const map = {};
    for (const t of tasks || []) {
      const key = `${t.projectId}:${t.timeframe}`;
      if (!map[key]) map[key] = [];
      map[key].push(t);
    }
    for (const key in map) map[key].sort((a, b) => a.order - b.order);
    return map;
  }, [tasks]);

  const toggleTheme = () => {
    update({ theme: settings.theme === 'dark' ? 'light' : 'dark' });
  };

  const handleAddProject = useCallback(async () => {
    const name = window.prompt('New project name');
    if (name && name.trim()) await addProject(name.trim());
  }, [addProject]);

  const handleDeleteProject = useCallback(async (id) => {
    const proj = (projects || []).find((p) => p.id === id);
    if (!window.confirm(`Delete "${proj?.name}" and all its tasks?`)) return;
    await deleteProject(id);
  }, [projects, deleteProject]);

  const openNewTask = useCallback((projectId, timeframe = 'today') => {
    setModalState({ task: null, defaultProjectId: projectId, defaultTimeframe: timeframe });
  }, []);

  const openTask = useCallback((task) => {
    setModalState({ task, defaultProjectId: task.projectId, defaultTimeframe: task.timeframe });
  }, []);

  const closeModal = useCallback(() => setModalState(null), []);

  const handleSave = useCallback(async (data) => {
    if (modalState?.task) {
      await updateTask(modalState.task.id, data);
    } else {
      await addTask(data);
    }
    setModalState(null);
  }, [modalState, updateTask, addTask]);

  const handleDelete = useCallback(async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    setModalState(null);
  }, [deleteTask]);

  const handleDragStart = useCallback((e, task) => {
    setDraggedTaskId(task.id);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedTaskId(null);
    setHoverCell(null);
  }, []);

  const handleDrop = useCallback(async (e, projectId, timeframe) => {
    e.preventDefault();
    setHoverCell(null);
    if (draggedTaskId == null) return;
    await moveTask(draggedTaskId, { projectId, timeframe });
    setDraggedTaskId(null);
  }, [draggedTaskId, moveTask]);

  const loading = projects === undefined || tasks === undefined;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
      <div className="px-4 py-6 max-w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Board</h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
              Projects × timeframes, all local
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl hover:opacity-70 transition-opacity"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
            aria-label="Toggle theme"
          >
            {settings.theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12" style={{ color: 'var(--muted)' }}>Loading…</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12" style={{ color: 'var(--muted)' }}>
            <p className="text-lg mb-3">No projects yet</p>
            <button
              onClick={handleAddProject}
              className="px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)', color: 'white' }}
            >
              + Add your first project
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto pb-4">
            <div
              className="grid gap-2 min-w-max"
              style={{ gridTemplateColumns: `140px repeat(${projects.length}, minmax(240px, 1fr)) 160px` }}
            >
              {/* Header row */}
              <div className="sticky left-0 z-10" style={{ backgroundColor: 'var(--bg)' }} />
              {projects.map((project) => (
                <ProjectHeader
                  key={project.id}
                  project={project}
                  onRename={renameProject}
                  onDelete={handleDeleteProject}
                  onAddTask={() => openNewTask(project.id, 'today')}
                />
              ))}
              <div className="flex items-center">
                <button
                  onClick={handleAddProject}
                  className="w-full h-full min-h-[42px] rounded-lg text-sm font-medium hover:opacity-80 flex items-center justify-center gap-1"
                  style={{ backgroundColor: 'var(--surface)', border: '1px dashed var(--border)', color: 'var(--muted)' }}
                >
                  + Project
                </button>
              </div>

              {/* Timeframe rows */}
              {TIMEFRAMES.map((tf) => (
                <FragmentRow
                  key={tf.id}
                  timeframe={tf}
                  projects={projects}
                  tasksByCell={tasksByCell}
                  hoverCell={hoverCell}
                  setHoverCell={setHoverCell}
                  onDrop={handleDrop}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onOpenTask={openTask}
                  onToggle={toggleComplete}
                  onAddTask={openNewTask}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <TaskDetailModal
        open={!!modalState}
        task={modalState?.task}
        projects={projects}
        defaultProjectId={modalState?.defaultProjectId}
        defaultTimeframe={modalState?.defaultTimeframe}
        onClose={closeModal}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}

function FragmentRow({ timeframe, projects, tasksByCell, hoverCell, setHoverCell, onDrop, onDragStart, onDragEnd, onOpenTask, onToggle, onAddTask }) {
  return (
    <>
      <div
        className="sticky left-0 z-10 flex items-start pt-2.5"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <span className="text-sm font-semibold" style={{ color: 'var(--muted)' }}>{timeframe.label}</span>
      </div>
      {projects.map((project) => {
        const key = `${project.id}:${timeframe.id}`;
        const cellTasks = tasksByCell[key] || [];
        const isHover = hoverCell === key;
        return (
          <div
            key={key}
            onDragOver={(e) => { e.preventDefault(); if (hoverCell !== key) setHoverCell(key); }}
            onDragLeave={() => setHoverCell((h) => (h === key ? null : h))}
            onDrop={(e) => onDrop(e, project.id, timeframe.id)}
            className="min-h-[64px] rounded-lg p-1.5 flex flex-col gap-1.5 transition-colors"
            style={{
              backgroundColor: isHover ? 'var(--surface)' : 'transparent',
              border: isHover ? '1px dashed var(--accent)' : '1px dashed transparent',
            }}
          >
            {cellTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onOpen={onOpenTask}
                onToggle={onToggle}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
            ))}
            {cellTasks.length === 0 && (
              <button
                onClick={() => onAddTask(project.id, timeframe.id)}
                className="text-xs text-left px-1.5 py-1 rounded hover:opacity-70"
                style={{ color: 'var(--muted)' }}
              >
                + add task
              </button>
            )}
          </div>
        );
      })}
      <div />
    </>
  );
}
