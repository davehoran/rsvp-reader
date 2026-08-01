import { useState, useRef, useEffect } from 'react';

export default function ProjectHeader({ project, onRename, onDelete, onAddTask }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commit = () => {
    const trimmed = name.trim();
    if (trimmed && trimmed !== project.name) onRename(project.id, trimmed);
    else setName(project.name);
    setEditing(false);
  };

  return (
    <div
      className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg"
      style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') { setName(project.name); setEditing(false); }
          }}
          className="flex-1 min-w-0 text-sm font-semibold rounded px-1.5 py-0.5 outline-none"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', border: '1px solid var(--border)' }}
        />
      ) : (
        <h3
          onDoubleClick={() => setEditing(true)}
          title="Double-click to rename"
          className="flex-1 min-w-0 text-sm font-semibold truncate cursor-text"
        >
          {project.name}
        </h3>
      )}
      <button
        onClick={onAddTask}
        className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded hover:opacity-70 text-base leading-none"
        style={{ backgroundColor: 'var(--accent)', color: 'white' }}
        aria-label={`Add task to ${project.name}`}
        title="Add task"
      >
        +
      </button>
      <button
        onClick={() => onDelete(project.id)}
        className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded hover:opacity-70 text-xs"
        style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--muted)' }}
        aria-label={`Delete ${project.name}`}
        title="Delete project"
      >
        ✕
      </button>
    </div>
  );
}
