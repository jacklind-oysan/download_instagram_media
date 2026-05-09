import express from 'express';
import { parseInstagramUrl } from '../services/instagram.js';
import { createBrowser, fetchPage, closeBrowser } from '../services/playwright.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }
  try {
    const shortcode = parseInstagramUrl(url);
    const browser = await createBrowser();
    const page = await fetchPage(browser, `https://www.instagram.com/p/${shortcode}/`);
    const { fetchInstagramMedia } = await import('../services/instagram.js');
    const media = await fetchInstagramMedia(shortcode, page);
    await closeBrowser();
    res.json(media);
  } catch (error) {
    await closeBrowser();
    if (error.message === 'Invalid Instagram URL') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;