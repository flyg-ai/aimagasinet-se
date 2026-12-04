const HOST = 'aimagasinet.se';
const KEY = 'dff6221a05d44d70b7a90e0939aba2c7';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

/** Pingar IndexNow med nya/uppdaterade URL:er så Bing, Yandex m.fl. hämtar
 *  dem direkt istället för att vänta på nästa crawl. api.indexnow.org
 *  vidarebefordrar till alla deltagande sökmotorer (Google deltar inte,
 *  Google använder Search Console/sitemaps istället).
 *
 *  Fire-and-forget: anropas från /api/revalidate efter en publicering, och
 *  ska aldrig fördröja eller fälla det svaret om IndexNow är nere. */
export async function pingIndexNow(paths: string[]): Promise<void> {
  const urlList = paths
    .filter((p) => p.startsWith('/'))
    .map((p) => `https://${HOST}${p}`);
  if (urlList.length === 0) return;

  try {
    await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList,
      }),
    });
  } catch (err) {
    console.error('[indexnow] ping failed:', err instanceof Error ? err.message : err);
  }
}
