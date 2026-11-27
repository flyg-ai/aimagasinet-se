import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import fs from 'node:fs';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const JOBS: { file: string; slug: string }[] = [
  { file: 'C:/Users/hallb/Downloads/aimageta', slug: 'nvidia-pausar-ai-serverleveranser-sydostasien' },
  { file: 'C:/Users/hallb/Downloads/aimagetb', slug: 'sp-overvager-nedgradering-nvidia-key-man-risk' },
  { file: 'C:/Users/hallb/Downloads/aimagetc', slug: 'openai-slar-ihop-chat-work-chatgpt-anvandargranser' },
  { file: 'C:/Users/hallb/Downloads/aimagetd', slug: 'rise-ojebyn-testar-humanoida-robotar-industrin' },
  { file: 'C:/Users/hallb/Downloads/aimagete', slug: 'delstatsaklagare-stoppa-character-ai-salja-chattar' },
  { file: 'C:/Users/hallb/Downloads/aimagetf', slug: 'svenska-foretag-4-3-miljarder-ai-forskning-2025' },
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
