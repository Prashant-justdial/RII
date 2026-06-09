# 🧠 Reference Image Intelligence

Upload any reference image → Claude Vision extracts its visual DNA → generates new design variations inspired by it.

## Pipeline

```
Upload → Vision Analysis → Design Blueprint → CSS Variations
           (Claude)           (Claude)           (Claude)
```

## Setup

### 1. Add your API key

Edit `backend/.env`:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### 2. Install dependencies (already done if you followed setup)

```bash
cd backend  && npm install
cd frontend && npm install
```

### 3. Start

**Option A — one command:**
```bash
./start.sh
```

**Option B — two terminals:**
```bash
# Terminal 1 — backend
cd backend && npm run dev

# Terminal 2 — frontend
cd frontend && npm run dev
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:3001

## Tech Stack

| Layer    | Tech                              |
|----------|-----------------------------------|
| Frontend | React 18 + TypeScript + Vite      |
| Backend  | Node.js + Express + TypeScript    |
| Vision   | Claude Opus (adaptive thinking)   |
| Upload   | multer (memory storage, 10 MB)    |

## Project Structure

```
rii/
├── backend/
│   ├── src/
│   │   ├── index.ts          Express server (ports 3001)
│   │   ├── types.ts          Shared TypeScript interfaces
│   │   └── services/
│   │       └── claude.ts     Claude API (analyse / blueprint / variations)
│   └── .env                  ANTHROPIC_API_KEY goes here
└── frontend/
    └── src/
        ├── App.tsx            Pipeline orchestrator
        ├── api.ts             Fetch wrappers
        ├── types.ts           TypeScript interfaces
        └── components/
            ├── StepIndicator.tsx   4-step progress bar
            ├── ImageUpload.tsx     Drag & drop upload
            ├── AnalysisPanel.tsx   Colour + style breakdown
            ├── BlueprintPanel.tsx  Design blueprint
            └── VariationsGrid.tsx  Generated CSS cards
```
