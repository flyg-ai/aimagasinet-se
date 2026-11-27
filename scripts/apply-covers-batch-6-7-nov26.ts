/**
 * Processar + laddar upp featured images för Volvo-robotar och key-man-risk.
 *
 *   npx tsx -r dotenv/config scripts/apply-covers-batch-6-7-nov26.ts dotenv_config_path=.env.local
 */
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import fs from 'node:fs';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const JOBS: { file: string; slug: string }[] = [
  { file: 'C:/Users/hallb/Downloads/aiaiai', slug: 'volvo-tranar-humanoida-robotar-fabriksjobb-samtidigt-2500-forsvinner' },
  { file: 'C:/Users/hallb/Downloads/aiaiaiai', slug: 'vd-beroendet-i-ai-jattarna-key-man-risk' },
];

async function main() {
  for (const job of JOBS) {
    const buf = fs.readFileSync(job.file);
    const webp = await sharp(buf).resize(1200, 675, { fit: 'cover' }).webp({ quality: 90 }).toBuffer();
    const now = new Date();
    const path = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${job.slug}.webp`;
    const { error: upErr } = await db.storage.from('featured-images').upload(path, webp, {
      upsert: true, cacheControl: '31536000', contentType: 'image/webp',
    });
    if (upErr) { console.error(job.slug, upErr); process.exit(1); }
    const { data: pub } = db.storage.from('featured-images').getPublicUrl(path);
    const url = pub.publicUrl;
    const { error: dbErr } = await db
      .from('articles')
      .update({ featured_image: url, og_image: url })
      .eq('slug', job.slug);
    if (dbErr) { console.error(job.slug, dbErr); process.exit(1); }
    console.log('OK:', job.slug, '->', url);
  }
}
main();
