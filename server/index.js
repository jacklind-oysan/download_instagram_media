import express from 'express';
import instagramRoutes from './routes/instagram.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/instagram', instagramRoutes);

app.get('/', (req, res) => {
  res.send('Instagram Downloader Server');
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;