import express from 'express';
import { parseInstagramUrl } from '../services/instagram.js';

const router = express.Router();

router.post('/parse', (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    const shortcode = parseInstagramUrl(url);
    res.json({ shortcode });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;