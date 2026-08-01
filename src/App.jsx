import { useState } from 'react';
import { SettingsProvider } from './contexts/SettingsContext.jsx';
import { ReaderProvider, useReader } from './contexts/ReaderContext.jsx';
import LibraryView from './components/library/LibraryView.jsx';
import ReaderView from './components/reader/ReaderView.jsx';
import BoardView from './kanban/components/BoardView.jsx';

const TABS = [
  { id: 'reader', label: '📖 Reader' },
  { id: 'board', label: '🗂️ Board' },
];

function NavTabs({ view, setView }) {
  return (
    <div className="flex justify-center pt-4">
      <div
        className="inline-flex gap-1 p-1 rounded-full"
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setView(tab.id)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
            style={{
              backgroundColor: view === tab.id ? 'var(--accent)' : 'transparent',
              color: view === tab.id ? 'white' : 'var(--fg)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function AppInner({ view, setView }) {
  const { readerState } = useReader();

  if (readerState) return <ReaderView />;

  return (
    <div style={{ backgroundColor: 'var(--bg)' }}>
      <NavTabs view={view} setView={setView} />
      {view === 'board' ? <BoardView /> : <LibraryView />}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState('reader');
  return (
    <SettingsProvider>
      <ReaderProvider>
        <AppInner view={view} setView={setView} />
      </ReaderProvider>
    </SettingsProvider>
  );
}
