# RSVP Reader

A fast, modern web application for speed reading using Rapid Serial Visual Presentation (RSVP) technology. Upload documents, configure your reading speed, and experience enhanced comprehension through the Optimal Recognition Point (ORP) algorithm.

## ✨ Features

- **Multi-format Support**: Read from TXT, Markdown, PDF, and EPUB files
- **RSVP Technology**: Words displayed one at a time with ORP highlighting for optimal comprehension
- **Configurable Speed**: Adjust reading speed from 50 to 1500 WPM (words per minute)
- **Smart Chunking**: Display 1, 2, or 3 words at a time
- **Intelligent Timing**: Automatic pauses at sentence/clause/paragraph endings
- **Bookmarking System**: Mark passages and import/export bookmarks
- **Theme Support**: Light and dark mode toggle
- **Auto-save**: Reading position automatically saved every 2 seconds
- **Local-First Architecture**: All data stored in browser (IndexedDB + LocalStorage)
- **Keyboard Shortcuts**: Full keyboard navigation support

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd rsvp-reader

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Built files are output to the `/dist` directory and ready for static hosting.

## 📖 Usage

### Uploading a Document

1. Click the **"+ Add Book"** button on the library screen
2. Select a file (TXT, MD, PDF, or EPUB)
3. The file is processed and stored locally in your browser

### Reading with RSVP

1. Click a book title to start reading
2. Adjust settings:
   - **WPM**: Use the +/− buttons or slider to set reading speed (50-1500)
   - **Chunk Size**: Select 1, 2, or 3 words per display
   - **Theme**: Toggle light/dark mode
3. Press **Space** to play/pause

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause |
| ← → | Skip ±10 words |
| Shift + ← → | Skip ±50 words |
| B | Add bookmark at current position |
| Esc | Return to library |
| Arrow Keys (on progress bar) | Move ±50 words |

### Managing Bookmarks

- Press **B** while reading to bookmark the current word
- Use the **Bookmarks** panel to view, delete, or jump to bookmarked passages
- Export bookmarks as JSON to backup or share
- Import previously exported bookmarks

## ⚙️ Configuration

### Settings (Stored Locally)

All settings are persisted in your browser and sync across sessions:

- **WPM (Words Per Minute)**: 50-1500, default 250
- **Chunk Size**: 1, 2, or 3 words, default 1
- **Theme**: 'light' or 'dark', default 'light'

### Theme Variables

The app includes comprehensive CSS variables for theming. Light and dark modes are defined with custom colors:

```css
Light Mode:  --bg, --fg, --surface, --border, --orp-color (red), --accent (blue)
Dark Mode:   Inverted colors for comfortable night reading
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── library/          # Book library and upload interface
│   ├── reader/           # RSVP display and controls
│   ├── settings/         # Settings panel
│   └── shared/           # Reusable components (Modal)
├── contexts/             # React Context for global state
│   ├── ReaderContext.jsx
│   └── SettingsContext.jsx
├── hooks/                # Custom React hooks
│   ├── useRSVP.js        # Playback and timing logic
│   ├── useLibrary.js     # Book management
│   ├── useFileParser.js  # File format detection
│   └── useBookmarks.js   # Bookmark operations
├── engine/               # RSVP algorithm implementation
│   ├── orp.js            # Optimal Recognition Point calculation
│   ├── tokenizer.js      # Word tokenization
│   └── timing.js         # WPM-based timing
├── parsers/              # File format parsers
│   ├── parsePdf.js
│   ├── parseEpub.js
│   ├── parseMd.js
│   └── parseTxt.js
├── db/                   # Database (Dexie/IndexedDB)
│   └── database.js
└── utils/                # Utility functions
    ├── localStorage.js
    └── bookmarkIO.js
```

## 🔧 Technology Stack

### Frontend Framework & Build
- **React 19** - UI library
- **Vite 6** - Lightning-fast module bundler
- **Tailwind CSS 4** - Utility-first CSS framework

### Data & Storage
- **Dexie 4** - IndexedDB abstraction layer
- **dexie-react-hooks** - React bindings for Dexie

### Document Parsing
- **pdf.js** - PDF text extraction
- **epubjs** - EPUB file reading
- **marked** - Markdown parsing

## 🎯 How RSVP Works

RSVP (Rapid Serial Visual Presentation) displays one word at a time at a controlled pace. The Optimal Recognition Point (ORP) algorithm highlights a specific character within each word based on its length, guiding your eyes to the recognition point for faster comprehension.

### Timing Intelligence

Reading speed adjusts dynamically based on punctuation:
- **Base speed**: Determined by WPM setting
- **Clause endings** (,;:): 1.4× slower
- **Sentence endings** (. ! ?): 2.0× slower
- **Paragraph endings**: 2.5× slower

This allows your brain more time to process complex punctuation without manual adjustment.

## 💾 Data Storage

### IndexedDB (via Dexie)
Books are stored with:
- Full text content
- Metadata (title, file type, word count)
- Sentence boundary markers for intelligent timing

### LocalStorage
- Settings (WPM, chunk size, theme)
- Reading positions per book
- Bookmarks and annotations

**Note:** All data is stored in your browser. Clear your browser data to reset the app.

## 🖥️ Browser Compatibility

- Modern Chrome, Firefox, Safari, and Edge (with IndexedDB and ES6 module support)
- Requires support for: IndexedDB, LocalStorage, FileReader API, Web Workers (for PDF.js)

## 📄 File Format Support

| Format | Support | Notes |
|--------|---------|-------|
| TXT | ✅ Full | Plain text files |
| Markdown | ✅ Full | Converted to plain text, preserves structure |
| PDF | ✅ Full | Text extraction (requires PDF.js worker) |
| EPUB | ✅ Full | eBook format (EPUB2 and EPUB3) |

## 🎨 Customization

### Styling
Global styles and theme variables are defined in `src/index.css`. Tailwind configuration is in the default Tailwind 4 setup.

### Algorithm Tuning
- **ORP calculation**: `src/engine/orp.js` (character index by word length)
- **Timing multipliers**: `src/engine/timing.js` (adjustment for punctuation)
- **Tokenization rules**: `src/engine/tokenizer.js` (sentence/clause detection)

## 🚀 Performance Optimizations

- **Code Splitting**: PDF.js and EPUB.js are split into separate bundles
- **Lazy Loading**: File parsers loaded on-demand
- **Efficient Rendering**: React's component optimization and key-based re-renders
- **IndexedDB**: Asynchronous database operations prevent UI blocking

## 🔐 Privacy

This application stores all data locally in your browser. No data is sent to external servers. Your documents, reading history, and bookmarks remain private on your device.

## 📝 Development

### Running Tests

Currently, the project uses component-level testing. Add tests with:
```bash
npm test
```

### Building & Deployment

```bash
npm run build
```

The `/dist` folder contains the production-ready app, suitable for:
- Static hosting (Netlify, Vercel, GitHub Pages)
- Docker containers
- CDN distribution

## 🐛 Known Limitations

- PDF text extraction works for searchable PDFs (not scanned images)
- EPUB support depends on proper ZIP structure
- Very large files (>50MB) may impact browser performance

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Create a feature branch
2. Make your changes
3. Ensure the app builds (`npm run build`)
4. Test on multiple browsers
5. Submit a pull request

## 📄 License

[Add your license here]

## 🙋 Support

For issues, feature requests, or questions:
- Open an issue on the repository
- Check existing issues for similar problems
- Review the code comments for implementation details

---

**Enjoy fast, focused reading with RSVP Reader!** 📚⚡
