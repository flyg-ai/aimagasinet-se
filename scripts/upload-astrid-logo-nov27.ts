import { createClient } from '@supabase/supabase-js';

const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

const BUCKET = 'featured-images';

async function fetchFromUnavatar(domain: string) {
  const res = await fetch(`https://unavatar.io/${domain}`);
  if (!res.ok) return null;
  const contentType = res.headers.get('content-type') ?? '';
  if (!contentType.startsWith('image/')) return null;
  if (contentType.includes('icon')) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength < 200) return null;
  if (contentType.includes('svg') && buf.toString('utf8').includes('Logo for unavatar')) return null;
  return { buf, contentType };
}

async function main() {
  const logo = await fetchFromUnavatar('astrid.so');
  if (!logo) { console.error('Ingen logga hittad för astrid.so'); process.exit(1); }
  console.log(`Hittade logga: ${logo.contentType}, ${logo.buf.byteLength} bytes`);

  const ext = logo.contentType.includes('svg') ? 'svg' : logo.contentType.includes('jpeg') ? 'jpg' : 'png';

  for (const prefix of ['logos', 'og']) {
    const key = `${prefix}/astrid-ai.${ext}`;
    const { error } = await db.storage.from(BUCKET).upload(key, logo.buf, {
      contentType: logo.contentType, upsert: true, cacheControl: '31536000',
    });
    if (error) { console.error(`✗ ${key}: ${error.message}`); process.exit(1); }
    console.log(`✓ uppladdad: ${key}`);
  }

  const { data: logoPub } = db.storage.from(BUCKET).getPublicUrl(`logos/astrid-ai.${ext}`);
  const { data: ogPub } = db.storage.from(BUCKET).getPublicUrl(`og/astrid-ai.${ext}`);
  console.log('featured_image:', logoPub.publicUrl);
  console.log('og_image:', ogPub.publicUrl);
}
main();
