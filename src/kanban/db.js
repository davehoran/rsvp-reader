import Dexie from 'dexie';

const db = new Dexie('kanban-board');

db.version(1).stores({
  projects: '++id, order',
  tasks: '++id, projectId, timeframe, order, completed',
});

export const TIMEFRAMES = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'thisWeek', label: 'This Week' },
  { id: 'nextWeek', label: 'Next Week' },
  { id: 'nextMonth', label: 'Next Month' },
];

export default db;
