# StudyVault

An offline-first mobile app for students and researchers to save research articles, add highlights, write personal notes, organize with tags, search content, and export notes.

## Features

- **Article Management** — save articles with title, authors, year, journal, link, and abstract
- **Highlights** — add color-coded highlights (yellow, blue, green) with optional page numbers
- **Personal Notes** — free-form, timestamped notes per article
- **Tag System** — create tags and filter articles by tag
- **Offline Search** — full-text search across titles, authors, highlights, and notes
- **Export** — export article notes as Markdown (`.md`) or plain text (`.txt`)
- **Fully Offline** — all data stored locally with SQLite; no internet required

---

## Tech Stack

| Layer      | Technology                                    |
| ---------- | --------------------------------------------- |
| Framework  | Expo ~55 · React Native 0.83 · React 19       |
| Styling    | NativeWind v4 (Tailwind CSS)                  |
| Navigation | React Navigation — native-stack + bottom-tabs |
| State      | Redux Toolkit (4 slices)                      |
| Database   | expo-sqlite v55 (async API)                   |
| Forms      | react-hook-form + zod                         |
| Icons      | @expo/vector-icons (Ionicons)                 |
| Export     | expo-file-system · expo-sharing               |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator / Android Emulator, or the Expo Go app

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd study-vault

# Install dependencies
npm install

# Start the development server
npm start
```

### Running on device

```bash
npm run ios       # iOS Simulator
npm run android   # Android Emulator
```

---

## Project Structure

```
study-vault/
├── App.js                   # Root — navigation setup (stack + bottom tabs)
├── index.js                 # Entry point
├── global.css               # NativeWind global stylesheet
├── tailwind.config.js       # Tailwind theme (colors, dark mode)
├── babel.config.js          # jsxImportSource for NativeWind v4
│
├── screens/
│   ├── HomeScreen.js        # Article list (Library tab)
│   ├── AddEditArticleScreen.js
│   ├── ArticleDetailScreen.js
│   ├── TagsScreen.js        # Tags management (Tags tab)
│   └── ExportScreen.js
│
├── components/
│   ├── ArticleList/         # ArticleItem, ArticlesList, ArticlesOutput
│   ├── ArticleDetail/       # Highlights, Notes sections
│   ├── ManageArticle/       # ArticleForm, Input
│   ├── Tags/                # TagItem, TagsList
│   ├── Search/              # SearchBar
│   └── UI/                  # Button, IconButton, LoadingOverlay, EmptyState
│
├── store/
│   ├── index.js             # Redux store
│   └── slices/              # articlesSlice, highlightsSlice, notesSlice, tagsSlice
│
├── services/
│   ├── articleService.js
│   ├── highlightService.js
│   ├── noteService.js
│   └── tagService.js
│
├── db/
│   └── database.js          # SQLite schema + initialization
│
├── util/
│   └── validators.js        # Zod schemas (article, highlight, note, tag)
│
├── constants/
│   └── styles.js            # Shadows, HighlightColors, Spacing, Radius
│
└──
```

---

## Architecture

```
Screen
  └── Redux (dispatch / selector)
        └── Service (articleService, highlightService, ...)
              └── SQLite (expo-sqlite async API)
```

- **Screens** dispatch actions and read state from Redux slices
- **Services** encapsulate all SQL queries — screens never touch the DB directly
- **Slices** hold normalized state and expose async thunks
- **Database** initializes tables on first run with `CREATE TABLE IF NOT EXISTS`

---

## Data Models

| Model      | Key Fields                                                              |
| ---------- | ----------------------------------------------------------------------- |
| Article    | id, title, authors, year, journal, link, abstract, createdAt, updatedAt |
| Highlight  | id, articleId, text, color (yellow/blue/green), page, createdAt         |
| Note       | id, articleId, content, createdAt                                       |
| Tag        | id, name                                                                |
| ArticleTag | articleId, tagId (ON DELETE CASCADE)                                    |

---

## Color Palette

| Token              | Hex       | Usage                        |
| ------------------ | --------- | ---------------------------- |
| `primary-500`      | `#4F46E5` | Buttons, active tab, accents |
| `primary-900`      | `#1E1B4B` | Primary text                 |
| `background`       | `#F5F6FA` | Screen background            |
| `surface`          | `#FFFFFF` | Cards, headers               |
| `accent-500`       | `#F59E0B` | Amber accent                 |
| `highlight-yellow` | `#FDE68A` | Yellow highlight             |
| `highlight-blue`   | `#BFDBFE` | Blue highlight               |
| `highlight-green`  | `#BBF7D0` | Green highlight              |

---

## License

MIT
