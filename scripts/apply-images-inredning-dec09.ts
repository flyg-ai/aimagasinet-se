import { config as loadEnv } from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

loadEnv({ path: '.env.local' });

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const BUCKET = 'featured-images';
const DIR = 'C:\\Users\\hallb\\Downloads\\New folder (3)\\';

const JOBS: { file: string; slug: string }[] = [
  { file: DIR + 'aimagdec9', slug: 'inredning' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_35 PM-2.png', slug: 'interior-ai' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_41 PM-3.png', slug: 'roomgpt' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_44 PM-4.png', slug: 'spacely-ai' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_48 PM-5.png', slug: 'reimagine-home' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_51 PM-6.png', slug: 'collov-ai' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_54 PM-7.png', slug: 'planner-5d' },
  { file: DIR + 'ChatGPT Image Dec 9, 2026, 08_56_57 PM-8.png', slug: 'ikea-kreativ' },
];

async function main() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');

  for (const job of JOBS) {
    const buf = readFileSync(job.file);
    const webp = await sharp(buf).resize(1200, 675, { fit: 'cover' }).webp({ quality: 90 }).toBuffer();
    const key = `${y}/${m}/${job.slug}.webp`;

    const { error: upErr } = await db.storage.from(BUCKET).upload(key, webp, {
      contentType: 'image/webp', upsert: true, cacheControl: '31536000',
    });
    if (upErr) { console.error(`✗ ${job.slug}: upload failed — ${upErr.message}`); continue; }

    const { data: pub } = db.storage.from(BUCKET).getPublicUrl(key);
    const { error: updErr } = await db.from('articles')
      .update({ featured_image: pub.publicUrl, og_image: pub.publicUrl })
      .eq('slug', job.slug);
    if (updErr) { console.error(`✗ ${job.slug}: DB update failed — ${updErr.message}`); continue; }

    console.log(`✓ ${job.slug} ← ${pub.publicUrl}`);
  }
}
main();
