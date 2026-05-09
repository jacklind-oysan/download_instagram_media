# Instagram Media Downloader - Design Specification

## Overview

A web tool for extracting and downloading media (videos/images) from Instagram share links.

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────────┐
│   Vue SPA    │ ←→  │  Node.js    │ ←→  │  Instagram      │
│             │     │  Server     │     │  (Target)       │
└─────────────┘     └─────────────┘     └─────────────────┘
```

- **Frontend**: Vue 3 + Vite (SPA)
- **Backend**: Node.js + Express
- **Scraper**: Playwright (headless browser)

## Data Flow

1. User pastes Instagram link → Frontend validates URL
2. Frontend POST to backend `/api/instagram`
3. Backend Playwright fetches Instagram page
4. Backend parses page → extracts media URLs
5. Backend returns JSON with media info
6. Frontend displays preview + download buttons

## API Design

### POST /api/instagram

**Request:**
```json
{
  "url": "https://www.instagram.com/reel/DXfH4rAkor_/"
}
```

**Response (Success):**
```json
{
  "type": "video",
  "mediaUrl": "https://...mp4",
  "thumbnail": "https://...jpg",
  "caption": "Post caption text..."
}
```
or
```json
{
  "type": "image",
  "mediaUrls": ["https://...jpg", "https://...jpg"],
  "caption": "Post caption..."
}
```

**Response (Error):**
```json
{
  "error": "Invalid URL" | "Content not found" | "Access denied"
}
```

## Project Structure

```
/
├── client/                 # Vue frontend
│   ├── src/
│   │   ├── App.vue
│   │   ├── components/
│   │   │   ├── LinkInput.vue
│   │   │   ├── MediaPreview.vue
│   │   │   └── DownloadBtn.vue
│   │   ├── services/
│   │   │   └── api.js
│   │   └── main.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── index.js
│   ├── routes/
│   │   └── instagram.js
│   ├── services/
│   │   └── instagram.js
│   └── package.json
└── SPEC.md
```

## TDD Workflow

### Frontend Tests (Vitest)

| File | Test Cases |
|------|-----------|
| `services/api.test.js` | URL validation, API response parsing, error handling |
| `components/LinkInput.test.js` | Input validation, submit handling |
| `components/MediaPreview.test.js` | Video rendering, image gallery rendering |
| `components/DownloadBtn.test.js` | Download trigger, progress display |

### Backend Tests (Jest)

| File | Test Cases |
|------|-----------|
| `routes/instagram.test.js` | Route validation, response format |
| `services/instagram.test.js` | URL parsing, media extraction (mock), error handling |

### E2E Tests (Playwright)

| File | Test Cases |
|------|-----------|
| `e2e/download.spec.js` | Full flow: paste URL → preview → download |

## Implementation Order (TDD)

1. **Backend Route** — Minimal Express setup + `/api/instagram` endpoint
2. **Backend Service** — Playwright integration with mocked responses
3. **Frontend API** — Axios service + response types
4. **Frontend Components** — UI building on top of API layer
5. **E2E** — Full integration test

## Dependencies

### Backend
- express
- playwright

### Frontend
- vue
- vite
- axios

### Testing
- vitest (frontend)
- jest (backend)
- @playwright/test (e2e)
