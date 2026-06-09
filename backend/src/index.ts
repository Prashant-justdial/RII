import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { analyzeImage, generateBlueprint, generateVariations } from './services/claude';

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '20mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 10 * 1024 * 1024 },  // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    cb(null, allowed.includes(file.mimetype));
  },
});

// ── Health ─────────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// ── Step 1: Analyse image ──────────────────────────────────────────────────────
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image file' });

    const base64    = req.file.buffer.toString('base64');
    const mediaType = req.file.mimetype;

    console.log(`[analyze] Received ${mediaType} (${(req.file.size / 1024).toFixed(0)} KB)`);
    const attributes = await analyzeImage(base64, mediaType);
    console.log('[analyze] Done —', attributes.style.name, attributes.style.mood);

    res.json({ success: true, attributes });
  } catch (err: any) {
    console.error('[analyze] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Step 2: Generate blueprint ─────────────────────────────────────────────────
app.post('/api/blueprint', async (req, res) => {
  try {
    const { attributes } = req.body;
    if (!attributes) return res.status(400).json({ error: 'attributes required' });

    console.log('[blueprint] Generating blueprint…');
    const blueprint = await generateBlueprint(attributes);
    console.log('[blueprint] Done —', blueprint.name);

    res.json({ success: true, blueprint });
  } catch (err: any) {
    console.error('[blueprint] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Step 3: Generate variations ────────────────────────────────────────────────
app.post('/api/variations', async (req, res) => {
  try {
    const { blueprint, attributes, count = 6 } = req.body;
    if (!blueprint || !attributes) {
      return res.status(400).json({ error: 'blueprint and attributes required' });
    }

    console.log(`[variations] Generating ${count} variations…`);
    const variations = await generateVariations(blueprint, attributes, count);
    console.log(`[variations] Done — ${variations.length} created`);

    res.json({ success: true, variations });
  } catch (err: any) {
    console.error('[variations] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Start ──────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🧠 Reference Image Intelligence — Backend`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   ANTHROPIC_API_KEY: ${process.env.ANTHROPIC_API_KEY ? '✓ set' : '✗ missing'}\n`);
});
