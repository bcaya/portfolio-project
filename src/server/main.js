import express from 'express';
import ViteExpress from 'vite-express';
import cors from 'cors';
import 'dotenv/config';
import { createDiscogsRouter } from './discogs.js';

const app = express();

app.use(cors());
app.use(createDiscogsRouter());

ViteExpress.listen(app, 3000, () => {
  console.log('Server is listening on port 3000...');
});
