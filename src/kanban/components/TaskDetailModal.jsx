import { useState, useEffect } from 'react';
import { TIMEFRAMES } from '../db.js';

const inputStyle = {
  backgroundColor: 'var(--bg)',
  color: 'var(--fg)',
  border: '1px solid var(--border)',
};

export default function TaskDetailModal({ open, task, projects, defaultProjectId, defaultTimeframe, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [projectId, setProjectId] = useState(null);
  const [timeframe, setTimeframe] = useState('today');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTitle(task?.title || '');
    setDescription(task?.description || '');
    setTagsText((task?.tags || []).join(', '));
    setProjectId(task?.projectId ?? defaultProjectId ?? null);
    setTimeframe(task?.timeframe || defaultTimeframe || 'today');
    setCompleted(!!task?.completed);
  }, [open, task, defaultProjectId, defaultTimeframe]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    const tags = tagsText.split(',').map((t) => t.trim()).filter(Boolean);
    onSave({
      title: trimmedTitle,
      description: description.trim(),
      tags,
      projectId,
      timeframe,
      completed,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: 'var(--surface)', color: 'var(--fg)', border: '1px solid var(--border)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">{task ? 'Task Details' : 'New Task'}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:opacity-70"
            style={{ backgroundColor: 'var(--border)' }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            <span style={{ color: 'var(--muted)' }}>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              autoFocus
              className="rounded-lg px-3 py-2 text-sm outline-none"
              style={inputStyle}
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span style={{ color: 'var(--muted)' }}>Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more detail…"
              rows={4}
              className="rounded-lg px-3 py-2 text-sm outline-none resize-none"
              style={inputStyle}
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span style={{ color: 'var(--muted)' }}>Tags (comma separated)</span>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="urgent, design, backend"
              className="rounded-lg px-3 py-2 text-sm outline-none"
              style={inputStyle}
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-sm">
              <span style={{ color: 'var(--muted)' }}>Project</span>
              <select
                value={projectId ?? ''}
                onChange={(e) => setProjectId(Number(e.target.value))}
                className="rounded-lg px-3 py-2 text-sm outline-none"
                style={inputStyle}
              >
                {(projects || []).map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span style={{ color: 'var(--muted)' }}>Timeframe</span>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="rounded-lg px-3 py-2 text-sm outline-none"
                style={inputStyle}
              >
                {TIMEFRAMES.map((tf) => (
                  <option key={tf.id} value={tf.id}>{tf.label}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm mt-1">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="w-4 h-4 cursor-pointer"
            />
            <span>Completed</span>
          </label>
        </div>

        <div className="flex items-center justify-between gap-3 mt-6">
          {task ? (
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-2 rounded-lg text-sm font-medium hover:opacity-80"
              style={{ color: '#ef4444', border: '1px solid var(--border)' }}
            >
              Delete
            </button>
          ) : <span />}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium hover:opacity-80"
              style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)', color: 'white' }}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
