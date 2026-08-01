export default function TaskCard({ task, onOpen, onToggle, onDragStart, onDragEnd }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      onClick={() => onOpen(task)}
      className="group rounded-lg px-2.5 py-2 cursor-pointer hover:opacity-90 transition-opacity"
      style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)' }}
    >
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          checked={!!task.completed}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onToggle(task.id, e.target.checked)}
          className="mt-0.5 w-4 h-4 flex-shrink-0 cursor-pointer"
        />
        <div className="min-w-0 flex-1">
          <p
            className="text-sm leading-snug break-words"
            style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? 'var(--muted)' : 'var(--fg)',
            }}
          >
            {task.title}
          </p>
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-1.5 py-0.5 rounded-full leading-none"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
