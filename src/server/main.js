import express from "express";
import ViteExpress from "vite-express";
import axios from "axios";
import cors from "cors";
import { createClient } from "redis";
import 'dotenv/config'; // Ensure environment variables are loaded
import crypto from 'node:crypto';

const app = express();

// Enable CORS for all routes
app.use(cors());

// Redis client setup
const redisClient = createClient({
  password: process.env.REDIS_KEY,
  socket: {
    host: 'redis-15116.c1.us-west-2-2.ec2.redns.redis-cloud.com',
    port: 15116
  }
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));

await redisClient.connect();

const CACHE_DURATION = 600 * 1000; // Cache duration in milliseconds (e.g., 10 minutes)

const getOAuthHeader = () => {
  return `OAuth oauth_consumer_key="${process.env.API_KEY}",oauth_token="${process.env.API_TOKEN}",oauth_signature_method="PLAINTEXT",oauth_timestamp="${Math.floor(Date.now() / 1000)}",oauth_nonce="${crypto.randomBytes(16).toString('hex')}",oauth_version="1.0",oauth_signature="${process.env.OAUTH_SIGNATURE}"`;
};

const fetchData = async (url, headers) => {
  const cacheKey = url;
  const cached = await redisClient.get(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const response = await axios.get(url, { headers });
  const data = response.data;
  await redisClient.set(cacheKey, JSON.stringify(data), {
    EX: CACHE_DURATION / 1000 // Set expiration time in seconds
  });

  return data;
};

// Proxy endpoint for images
app.get('/proxy-image', async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).send('No URL provided');
  }

  try {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const contentType = response.headers['content-type'];

    res.set('Content-Type', contentType);
    res.set('Access-Control-Allow-Origin', '*');
    res.send(response.data);
  } catch (error) {
    console.error('Error proxying image:', error);
    res.status(500).send('Failed to proxy image');
  }
});

// Fetch records with Axios and cache results
app.get('/api/records', async (req, res) => {
  const url = 'https://api.discogs.com/users/ghostly64/collection/folders/7261507/releases?per_page=100';
  try {
    const data = await fetchData(url, {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'User-Agent': 'PostmanDiscogs/1.0',
      'Authorization': getOAuthHeader()
    });
    res.json(data);
  } catch (error) {
    console.error('Error fetching records:', error);
    res.status(500).json({ error: 'Failed to fetch data from Discogs' });
  }
});

// Fetch individual record by ID with Axios and cache results
app.get('/api/records/:id', async (req, res) => {
  const url = `https://api.discogs.com/releases/${req.params.id}`;
  try {
    const data = await fetchData(url, {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'User-Agent': 'PostmanDiscogs/1.0',
      'Authorization': getOAuthHeader()
    });
    res.json(data);
  } catch (error) {
    console.error('Error fetching record:', error);
    res.status(500).json({ error: 'Failed to fetch data from Discogs' });
  }
});

// Fetch Last.fm data with Axios and cache results
app.get('/api/lastfm', async (req, res) => {
  const url = 'https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=cosmos_ghost&api_key=feac3c66b49820bcd0d4f40b4338b913&format=json';
  try {
    const data = await fetchData(url);
    res.json({ recentTracks: data?.recenttracks?.track });
  } catch (error) {
    console.error('Error fetching Last.fm data:', error);
    res.status(500).json({ error: 'Failed to fetch data from Last.fm' });
  }
});

ViteExpress.listen(app, 3000, () => {
  console.log("Server is listening on port 3000...");
});
