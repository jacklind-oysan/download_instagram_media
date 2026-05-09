# Instagram Media Downloader Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a web tool for extracting and downloading media from Instagram share links using Vue frontend + Node.js backend with Playwright.

**Architecture:** Vue 3 SPA with Express backend. Playwright handles Instagram page fetching and media extraction. TDD workflow throughout.

**Tech Stack:** Vue 3, Vite, Express, Playwright, Vitest, Jest

---

## Chunk 1: Project Setup

**Goal:** Initialize project structure with package.json for both client and server.

### Task 1: Create Server Project Structure

**Files:**
- Create: `server/package.json`
- Create: `server/index.js`
- Create: `server/routes/instagram.js`
- Create: `server/services/instagram.js`
- Create: `server/services/__tests__/instagram.test.js`

- [ ] **Step 1: Write the failing test**

```javascript
// server/services/__tests__/instagram.test.js
import { jest } from '@jest/globals';

describe('Instagram Service', () => {
  test('parseInstagramUrl extracts shortcode from reel URL', () => {
    const url = 'https://www.instagram.com/reel/DXfH4rAkor_/?igsh=MWIyd2Z2NnhibzE4YQ==';
    const shortcode = parseInstagramUrl(url);
    expect(shortcode).toBe('DXfH4rAkor_');
  });

  test('parseInstagramUrl extracts shortcode from post URL', () => {
    const url = 'https://www.instagram.com/p/ABC123/';
    const shortcode = parseInstagramUrl(url);
    expect(shortcode).toBe('ABC123');
  });

  test('parseInstagramUrl throws on invalid URL', () => {
    expect(() => parseInstagramUrl('not-a-url')).toThrow('Invalid Instagram URL');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npm test
Expected: FAIL - parseInstagramUrl is not defined
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// server/services/instagram.js
export function parseInstagramUrl(url) {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (!match) throw new Error('Invalid Instagram URL');
  return match[1];
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd server && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git init && git add server/package.json server/services/instagram.js server/services/__tests__/instagram.test.js
git commit -m "feat: add Instagram URL parsing service with tests"
```

### Task 2: Create Server Route Tests

**Files:**
- Modify: `server/routes/__tests__/instagram.test.js`

- [ ] **Step 1: Write the failing test**

```javascript
// server/routes/__tests__/instagram.test.js
import { jest } from '@jest/globals';

describe('POST /api/instagram', () => {
  test('returns 400 for missing URL', async () => {
    const response = await request(app)
      .post('/api/instagram')
      .send({});
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('URL is required');
  });

  test('returns 400 for invalid URL', async () => {
    const response = await request(app)
      .post('/api/instagram')
      .send({ url: 'not-a-url' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid Instagram URL');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npm test
Expected: FAIL - app not defined
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// server/index.js
import express from 'express';
import instagramRouter from './routes/instagram.js';

const app = express();
app.use(express.json());
app.use('/api/instagram', instagramRouter);

export default app;

// server/routes/instagram.js
import { Router } from 'express';
import { parseInstagramUrl } from '../services/instagram.js';

const router = Router();

router.post('/', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });
  
  try {
    const shortcode = parseInstagramUrl(url);
    res.json({ shortcode });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd server && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add server/index.js server/routes/instagram.js server/routes/__tests__/instagram.test.js
git commit -m "feat: add Express server with /api/instagram route"
```

### Task 3: Create Vue Client Project Structure

**Files:**
- Create: `client/package.json`
- Create: `client/vite.config.js`
- Create: `client/index.html`
- Create: `client/src/main.js`
- Create: `client/src/App.vue`
- Create: `client/src/services/api.js`
- Create: `client/src/services/__tests__/api.test.js`
- Create: `client/src/components/LinkInput.vue`
- Create: `client/src/components/MediaPreview.vue`
- Create: `client/src/components/DownloadBtn.vue`

- [ ] **Step 1: Write the failing test**

```javascript
// client/src/services/__tests__/api.test.js
import { describe, test, expect } from 'vitest';

describe('API Service', () => {
  test('validateUrl returns true for valid reel URL', () => {
    const url = 'https://www.instagram.com/reel/DXfH4rAkor_/';
    expect(validateUrl(url)).toBe(true);
  });

  test('validateUrl returns false for invalid URL', () => {
    expect(validateUrl('not-a-url')).toBe(false);
    expect(validateUrl('')).toBe(false);
  });

  test('parseResponse extracts video type correctly', () => {
    const response = {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      thumbnail: 'https://example.com/thumb.jpg',
      caption: 'Test caption'
    };
    const parsed = parseResponse(response);
    expect(parsed.type).toBe('video');
    expect(parsed.mediaUrl).toBe('https://example.com/video.mp4');
  });

  test('parseResponse extracts image type correctly', () => {
    const response = {
      type: 'image',
      mediaUrls: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
      caption: 'Test caption'
    };
    const parsed = parseResponse(response);
    expect(parsed.type).toBe('image');
    expect(parsed.mediaUrls).toHaveLength(2);
  });

  test('parseResponse throws on error response', () => {
    expect(() => parseResponse({ error: 'Invalid URL' })).toThrow('Invalid URL');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd client && npm test
Expected: FAIL - validateUrl, parseResponse not defined
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// client/src/services/api.js
export function validateUrl(url) {
  if (!url) return false;
  return /instagram\.com\/(?:reel|p)\/[A-Za-z0-9_-]+/.test(url);
}

export function parseResponse(data) {
  if (data.error) throw new Error(data.error);
  if (data.type === 'video') {
    return {
      type: 'video',
      mediaUrl: data.mediaUrl,
      thumbnail: data.thumbnail,
      caption: data.caption
    };
  }
  return {
    type: 'image',
    mediaUrls: data.mediaUrls,
    caption: data.caption
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd client && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add client/package.json client/vite.config.js client/index.html client/src/
git commit -m "feat: add Vue client with API service and tests"
```

---

## Chunk 2: Playwright Integration

**Goal:** Add Playwright for fetching Instagram pages and extracting media URLs.

### Task 4: Playwright Media Extraction

**Files:**
- Modify: `server/services/instagram.js`
- Modify: `server/services/__tests__/instagram.test.js`

- [ ] **Step 1: Write the failing test**

```javascript
test('fetchInstagramMedia returns video data for reel', async () => {
  const mockPage = {
    content: () => Promise.resolve('<html><script>window._sharedData = {"entry_data":{"PostPage":{"graphql":{"shortcode_media":{"video_url":"https://cdn.example.com/video.mp4","display_resources":[{"src":"https://cdn.example.com/thumb.jpg"}]}}}}}}</script></html>')
  };
  const result = await fetchInstagramMedia('DXfH4rAkor_', mockPage);
  expect(result.type).toBe('video');
  expect(result.mediaUrl).toBe('https://cdn.example.com/video.mp4');
});

test('fetchInstagramMedia returns image data for post', async () => {
  const mockPage = {
    content: () => Promise.resolve('<html><script>window._sharedData = {"entry_data":{"PostPage":{"graphql":{"shortcode_media":{"display_resources":[{"src":"https://cdn.example.com/img1.jpg"},{"src":"https://cdn.example.com/img2.jpg"}]}}}}}}</script></html>')
  };
  const result = await fetchInstagramMedia('ABC123', mockPage);
  expect(result.type).toBe('image');
  expect(result.mediaUrls).toHaveLength(2);
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npm test
Expected: FAIL - fetchInstagramMedia not defined
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// server/services/instagram.js
export async function fetchInstagramMedia(shortcode, page) {
  // Implementation uses regex to extract from page content
  const content = await page.content();
  const match = content.match(/"video_url":"([^"]+)"/);
  if (match) {
    const thumbMatch = content.match(/"display_resources":\[{"src":"([^"]+)"/);
    return {
      type: 'video',
      mediaUrl: match[1].replace(/\\u0026/g, '&'),
      thumbnail: thumbMatch ? thumbMatch[1].replace(/\\u0026/g, '&') : null
    };
  }
  const imgMatches = [...content.matchAll(/"display_resources":\[{"src":"([^"]+)"/g)];
  const mediaUrls = imgMatches.map(m => m[1].replace(/\\u0026/g, '&'));
  return {
    type: 'image',
    mediaUrls
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd server && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add server/services/instagram.js server/services/__tests__/instagram.test.js
git commit -m "feat: add Playwright media extraction with mocked tests"
```

### Task 5: Playwright Browser Integration

**Files:**
- Modify: `server/index.js`
- Create: `server/services/playwright.js`

- [ ] **Step 1: Write the failing test**

```javascript
test('createBrowser returns a browser instance', async () => {
  const browser = await createBrowser();
  expect(browser).toBeDefined();
  await browser.close();
});

test('fetchPage returns page with content', async () => {
  const browser = await createBrowser();
  const page = await fetchPage(browser, 'https://example.com');
  expect(page).toBeDefined();
  await browser.close();
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npm test
Expected: FAIL - createBrowser not defined
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// server/services/playwright.js
import { chromium } from 'playwright';

let browserInstance = null;

export async function createBrowser() {
  if (!browserInstance) {
    browserInstance = await chromium.launch({ headless: true });
  }
  return browserInstance;
}

export async function fetchPage(browser, url) {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  return page;
}

export async function closeBrowser() {
  if (browserInstance) {
    await browserInstance.close();
    browserInstance = null;
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd server && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add server/services/playwright.js
git commit -m "feat: add Playwright browser management"
```

---

## Chunk 3: Vue Components

**Goal:** Build Vue components for link input, media preview, and download functionality.

### Task 6: LinkInput Component

**Files:**
- Create: `client/src/components/__tests__/LinkInput.test.js`
- Modify: `client/src/components/LinkInput.vue`

- [ ] **Step 1: Write the failing test**

```javascript
import { mount } from '@vue/test-utils';
import LinkInput from '../LinkInput.vue';

test('emits submit event with URL on valid input', async () => {
  const wrapper = mount(LinkInput);
  await wrapper.find('input').setValue('https://www.instagram.com/reel/ABC123/');
  await wrapper.find('button').trigger('click');
  expect(wrapper.emitted('submit')[0][0]).toBe('https://www.instagram.com/reel/ABC123/');
});

test('shows error for invalid URL', async () => {
  const wrapper = mount(LinkInput);
  await wrapper.find('input').setValue('not-a-url');
  await wrapper.find('button').trigger('click');
  expect(wrapper.find('.error').text()).toBe('Please enter a valid Instagram URL');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd client && npm test
Expected: FAIL - LinkInput component not defined
```

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <div class="link-input">
    <input 
      v-model="url" 
      type="text" 
      placeholder="Paste Instagram URL here..."
      @keyup.enter="handleSubmit"
    />
    <button @click="handleSubmit">Fetch</button>
    <span v-if="error" class="error">{{ error }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { validateUrl } from '../services/api.js';

const emit = defineEmits(['submit']);
const url = ref('');
const error = ref('');

const handleSubmit = () => {
  error.value = '';
  if (!validateUrl(url.value)) {
    error.value = 'Please enter a valid Instagram URL';
    return;
  }
  emit('submit', url.value);
};
</script>
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd client && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add client/src/components/LinkInput.vue client/src/components/__tests__/LinkInput.test.js
git commit -m "feat: add LinkInput component with validation"
```

### Task 7: MediaPreview Component

**Files:**
- Create: `client/src/components/__tests__/MediaPreview.test.js`
- Modify: `client/src/components/MediaPreview.vue`

- [ ] **Step 1: Write the failing test**

```javascript
test('renders video preview when type is video', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      thumbnail: 'https://example.com/thumb.jpg'
    }
  });
  expect(wrapper.find('video').exists()).toBe(true);
  expect(wrapper.find('video').attributes('src')).toBe('https://example.com/video.mp4');
});

test('renders image gallery when type is image', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'image',
      mediaUrls: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg']
    }
  });
  expect(wrapper.findAll('img')).toHaveLength(2);
});

test('displays caption text', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      caption: 'Test caption'
    }
  });
  expect(wrapper.find('.caption').text()).toBe('Test caption');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd client && npm test
Expected: FAIL - MediaPreview not defined
```

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <div class="media-preview">
    <video v-if="type === 'video'" controls :src="mediaUrl" :poster="thumbnail" />
    <div v-else class="image-gallery">
      <img v-for="(url, i) in mediaUrls" :key="i" :src="url" />
    </div>
    <p v-if="caption" class="caption">{{ caption }}</p>
  </div>
</template>

<script setup>
defineProps({
  type: String,
  mediaUrl: String,
  thumbnail: String,
  mediaUrls: Array,
  caption: String
});
</script>
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd client && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add client/src/components/MediaPreview.vue client/src/components/__tests__/MediaPreview.test.js
git commit -m "feat: add MediaPreview component with video/image support"
```

### Task 8: DownloadBtn Component

**Files:**
- Create: `client/src/components/__tests__/DownloadBtn.test.js`
- Modify: `client/src/components/DownloadBtn.vue`

- [ ] **Step 1: Write the failing test**

```javascript
test('triggers download on click', async () => {
  const mockClick = vi.fn();
  vi.stubGlobal('click', mockClick);
  
  const wrapper = mount(DownloadBtn, {
    props: { url: 'https://example.com/video.mp4', filename: 'video.mp4' }
  });
  await wrapper.find('button').trigger('click');
  expect(mockClick).toHaveBeenCalled();
});

test('shows loading state while downloading', async () => {
  const wrapper = mount(DownloadBtn, {
    props: { url: 'https://example.com/video.mp4', filename: 'video.mp4' }
  });
  await wrapper.find('button').trigger('click');
  expect(wrapper.find('.loading').exists()).toBe(true);
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd client && npm test
Expected: FAIL - DownloadBtn not defined
```

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <button @click="handleDownload" :disabled="loading">
    <span v-if="loading">Downloading...</span>
    <span v-else>Download {{ type === 'video' ? 'Video' : 'Image(s)' }}</span>
  </button>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  type: String,
  url: [String, Array],
  filename: String
});

const loading = ref(false);

const handleDownload = async () => {
  loading.value = true;
  try {
    const urls = Array.isArray(props.url) ? props.url : [props.url];
    for (const url of urls) {
      const a = document.createElement('a');
      a.href = url;
      a.download = props.filename || 'media';
      a.click();
    }
  } finally {
    loading.value = false;
  }
};
</script>
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd client && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add client/src/components/DownloadBtn.vue client/src/components/__tests__/DownloadBtn.test.js
git commit -m "feat: add DownloadBtn component with download functionality"
```

### Task 9: App.vue Integration

**Files:**
- Modify: `client/src/App.vue`

- [ ] **Step 1: Write the failing test**

```javascript
test('fetches media on form submit', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    json: () => Promise.resolve({
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4'
    })
  }));
  
  const wrapper = mount(App);
  await wrapper.find('input').setValue('https://www.instagram.com/reel/ABC123/');
  await wrapper.find('button').trigger('click');
  
  await flushPromises();
  expect(wrapper.find(MediaPreview).exists()).toBe(true);
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd client && npm test
Expected: FAIL - App component not found
```

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <div class="app">
    <h1>Instagram Media Downloader</h1>
    <LinkInput @submit="handleSubmit" />
    <div v-if="loading" class="loading">Loading...</div>
    <MediaPreview v-if="media" v-bind="media" />
    <DownloadBtn v-if="media" v-bind="downloadProps" />
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import LinkInput from './components/LinkInput.vue';
import MediaPreview from './components/MediaPreview.vue';
import DownloadBtn from './components/DownloadBtn.vue';
import { fetchInstagramMedia } from './services/api.js';

const loading = ref(false);
const media = ref(null);
const error = ref('');

const handleSubmit = async (url) => {
  loading.value = true;
  error.value = '';
  try {
    media.value = await fetchInstagramMedia(url);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
};

const downloadProps = computed(() => ({
  type: media.value?.type,
  url: media.value?.type === 'video' ? media.value.mediaUrl : media.value?.mediaUrls,
  filename: `instagram_${Date.now()}`
}));
</script>
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd client && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add client/src/App.vue
git commit -m "feat: integrate all components in App.vue"
```

---

## Chunk 4: E2E and Integration

**Goal:** End-to-end tests and final integration.

### Task 10: Backend Route Full Integration

**Files:**
- Modify: `server/routes/instagram.js`
- Modify: `server/routes/__tests__/instagram.test.js`

- [ ] **Step 1: Write the failing test**

```javascript
test('full route returns media data on valid request', async () => {
  const mockPlaywright = {
    createBrowser: vi.fn().mockResolvedValue({
      newPage: vi.fn().mockResolvedValue({
        goto: vi.fn().mockResolvedValue(),
        content: vi.fn().mockResolvedValue('<html><script>window._sharedData = {"entry_data":{"PostPage":{"graphql":{"shortcode_media":{"video_url":"https://cdn.example.com/video.mp4"}}}}}}</script></html>')
      })
    })
  };
  
  const response = await request(app)
    .post('/api/instagram')
    .send({ url: 'https://www.instagram.com/reel/ABC123/' });
  
  expect(response.status).toBe(200);
  expect(response.body.type).toBe('video');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npm test
Expected: FAIL - fetchInstagramMedia not integrated
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// server/routes/instagram.js - integrated version
import { Router } from 'express';
import { parseInstagramUrl } from '../services/instagram.js';
import { fetchInstagramMedia, closeBrowser } from '../services/playwright.js';

const router = Router();

router.post('/', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });
  
  try {
    const shortcode = parseInstagramUrl(url);
    const browser = await createBrowser();
    const page = await fetchPage(browser, `https://www.instagram.com/p/${shortcode}/`);
    const media = await fetchInstagramMedia(shortcode, page);
    await closeBrowser();
    res.json(media);
  } catch (e) {
    await closeBrowser();
    res.status(500).json({ error: e.message });
  }
});

export default router;
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd server && npm test
Expected: PASS
```

- [ ] **Step 5: Commit**

```bash
git add server/routes/instagram.js
git commit -m "feat: integrate Playwright in API route"
```

### Task 11: E2E Test

**Files:**
- Create: `e2e/download.spec.js`

- [ ] **Step 1: Write the failing test**

```javascript
import { test, expect } from '@playwright/test';

test('full download flow', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  await page.fill('input', 'https://www.instagram.com/reel/DXfH4rAkor_/');
  await page.click('button');
  
  await expect(page.locator('.loading')).toBeVisible();
  await expect(page.locator('.media-preview')).toBeVisible({ timeout: 30000 });
  
  await page.click('button:has-text("Download")');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx playwright test e2e/download.spec.js
Expected: FAIL - test file not found
```

- [ ] **Step 3: Write minimal implementation**

```javascript
// Implementation ready - requires running servers
// Run: npm run dev (client on :5173) and npm run start (server on :3000)
```

- [ ] **Step 4: Run test (manual verification required)**

```bash
# Start servers and run e2e test manually
```

- [ ] **Step 5: Commit**

```bash
git add e2e/download.spec.js
git commit -m "feat: add E2E test for download flow"
```

---

## Implementation Commands

### Server
```bash
cd server
npm install
npm run dev    # Development mode
npm test       # Run tests
```

### Client
```bash
cd client
npm install
npm run dev   # Vite dev server on :5173
npm test       # Run tests
```

### E2E
```bash
npm run e2e    # Run Playwright E2E tests
```
