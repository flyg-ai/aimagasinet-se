/**
 * Laddar upp GPT-genererade omslagsbilder för 5-nyheter-batchen 26 nov 2026.
 * Samma mönster som apply-news-nov9-covers.ts.
 *
 *   npx tsx scripts/apply-covers-batch-5-nov26.ts
 */
import { config as loadEnv } from 'dotenv';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';

loadEnv({ path: '.env.local' });

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const BUCKET = 'featured-images';

const JOBS: { file: string; slug: string }[] = [
  { file: 'C:/Users/hallb/Downloads/aimagsinetet 1', slug: 'jensen-huang-tillbaka-politiska-dragkampen-kring-nvidia' },
  { file: 'C:/Users/hallb/Downloads/aimagasinet 2', slug: 'bp-flyttar-3000-ekonomitjanster-till-wipro' },
  { file: 'C:/Users/hallb/Downloads/aimagasinet 23', slug: 'new-york-forbjuder-ai-chatbot-leksaker-barn' },
  { file: 'C:/Users/hallb/Downloads/aimagasinet 4', slug: 'neuralink-far-fda-godkannande-pivotal-studie' },
  { file: 'C:/Users/hallb/Downloads/aimagasinet 5', slug: 'kinesiska-ai-labb-tappar-fart-chipexport-begransningar' },
];

async function main() {
  for (const job of JOBS) {
    const png = readFileSync(job.file);
    const webp = await sharp(png).resize(1200, 675, { fit: 'cover' }).webp({ quality: 90 }).toBuffer();
    const storageKey = `2026/11/${job.slug}.webp`;

    const { error: upErr } = await db.storage.from(BUCKET).upload(storageKey, webp, {
      contentType: 'image/webp', upsert: true, cacheControl: '31536000',
    });
    if (upErr) { console.error(`✗ ${job.slug}: upload failed — ${upErr.message}`); continue; }

    const { data: pub } = db.storage.from(BUCKET).getPublicUrl(storageKey);
    const { error: updErr } = await db.from('articles')
      .update({ featured_image: pub.publicUrl, og_image: pub.publicUrl })
      .eq('slug', job.slug);
    if (updErr) { console.error(`✗ ${job.slug}: DB update failed — ${updErr.message}`); continue; }

    console.log(`✓ ${job.slug} → ${pub.publicUrl}`);
  }
  console.log('\nDone.');
}

main().catch((e) => { console.error(e); process.exit(1); });
