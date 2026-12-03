import { Router } from 'express';
import axios from 'axios';
import { randomBytes } from 'node:crypto';

const CACHE_TTL_MS = 10 * 60 * 1000;
const TIMEOUT_MS = 5000;
const IMAGE_HOSTS = new Set(['i.discogs.com', 'img.discogs.com']);
const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const COLLECTION_URL = 'https://api.discogs.com/users/ghostly64/collection/folders/7261507/releases?per_page=100';

function cachedLoader(maxEntries, load) {
  const cache = new Map();
  const pending = new Map();

  function remove(key) {
    clearTimeout(cache.get(key)?.timer);
    cache.delete(key);
  }

  return async function get(key) {
    const hit = cache.get(key);
    if (hit && hit.expiresAt > Date.now()) return hit.value;
    if (hit) remove(key);
    if (pending.has(key)) return pending.get(key);

    const request = load(key).then(value => {
      if (cache.size >= maxEntries) remove(cache.keys().next().value);
      const timer = setTimeout(() => remove(key), CACHE_TTL_MS);
      timer.unref();
      cache.set(key, { value, timer, expiresAt: Date.now() + CACHE_TTL_MS });
      return value;
    }).finally(() => pending.delete(key));

    pending.set(key, request);
    return request;
  };
}

function imageUrl(input) {
  if (typeof input !== 'string') return null;
  try {
    const url = new URL(input);
    if (url.protocol !== 'https:' || !IMAGE_HOSTS.has(url.hostname) ||
        url.username || url.password || url.port) return null;

    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

function upstreamOptions() {
  return {
    timeout: TIMEOUT_MS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
    maxRedirects: 0,
    maxContentLength: 2 * 1024 * 1024,
  };
}

export function createDiscogsRouter() {
  const router = Router();
  let retryAt = 0;

  const loadRecords = cachedLoader(64, async url => {
    if (retryAt > Date.now()) throw { response: { status: 429 } };

    const timestamp = Math.floor(Date.now() / 1000);
    const nonce = randomBytes(16).toString('hex');
    const authorization = `OAuth oauth_consumer_key="${process.env.API_KEY}",oauth_token="${process.env.API_TOKEN}",oauth_signature_method="PLAINTEXT",oauth_timestamp="${timestamp}",oauth_nonce="${nonce}",oauth_version="1.0",oauth_signature="${process.env.OAUTH_SIGNATURE}"`;

    try {
      const response = await axios.get(url, {
        ...upstreamOptions(),
        headers: { 'User-Agent': 'BobbyCayaRecordCollection/1.0', Authorization: authorization },
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 429) {
        const header = error.response.headers?.['retry-after'];
        const delay = /^\d+$/.test(header)
          ? Number(header) * 1000
          : Date.parse(header) - Date.now();
        retryAt = Math.max(retryAt, Date.now() + (delay > 0 ? delay : 60_000));
      }
      throw error;
    }
  });

  const loadImage = cachedLoader(64, async url => {
    const response = await axios.get(url, { ...upstreamOptions(), responseType: 'arraybuffer' });
    const type = response.headers['content-type']?.split(';')[0].trim().toLowerCase();
    if (!IMAGE_TYPES.has(type) || !response.data.length) {
      throw new Error('Discogs did not return a supported image');
    }
    return { type, body: response.data };
  });

  async function sendRecords(url, res) {
    try {
      res.json(await loadRecords(url));
    } catch (error) {
      if (error.response?.status === 429) {
        res.set('Retry-After', String(Math.max(1, Math.ceil((retryAt - Date.now()) / 1000))));
        return res.status(429).json({ error: 'Discogs is rate limiting requests. Please try again shortly.' });
      }
      if (error.response?.status === 404) {
        return res.status(404).json({ error: 'Record not found on Discogs.' });
      }
      const status = isTimeout(error) ? 504 : 502;
      res.status(status).json({ error: 'Could not load data from Discogs. Please try again shortly.' });
    }
  }

  router.get('/api/records', (_req, res) => sendRecords(COLLECTION_URL, res));

  router.get('/api/records/:id', (req, res) => {
    if (!/^\d{1,12}$/.test(req.params.id)) {
      return res.status(400).json({ error: 'Invalid Discogs release ID.' });
    }
    return sendRecords(`https://api.discogs.com/releases/${req.params.id}`, res);
  });

  router.get('/proxy-image', async (req, res) => {
    const url = imageUrl(req.query.url);
    if (!url) return res.status(400).send('Invalid Discogs image URL');

    try {
      const image = await loadImage(url);
      res.set({
        'Content-Type': image.type,
        'Cache-Control': 'private, max-age=300',
        'X-Content-Type-Options': 'nosniff',
      });
      res.send(image.body);
    } catch (error) {
      res.status(isTimeout(error) ? 504 : 502).send('Could not load Discogs image');
    }
  });

  return router;
}

function isTimeout(error) {
  return ['ECONNABORTED', 'ETIMEDOUT', 'ERR_CANCELED'].includes(error.code);
}
