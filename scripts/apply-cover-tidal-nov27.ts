import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import fs from 'node:fs';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const file = 'C:/Users/hallb/Downloads/Neon Headphones and Dissolving Waveform.png';
  const slug = 'tidal-forbjuder-ai-musik-rensar-27-miljoner-latar';
  const buf = fs.readFileSync(file);
  const webp = await sharp(buf).resize(1200, 675, { fit: 'cover' }).webp({ quality: 90 }).toBuffer();
  const now = new Date();
  const path = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${slug}.webp`;
  const { error: upErr } = await db.storage.from('featured-images').upload(path, webp, {
    upsert: true, cacheControl: '31536000', contentType: 'image/webp',
  });
  if (upErr) { console.error(upErr); process.exit(1); }
  const { data: pub } = db.storage.from('featured-images').getPublicUrl(path);
  const url = pub.publicUrl;
  const { error: dbErr } = await db.from('articles').update({ featured_image: url, og_image: url }).eq('slug', slug);
  if (dbErr) { console.error(dbErr); process.exit(1); }
  console.log('OK:', slug, '->', url);
}
main();
