// چینی‌نگار offline cache. tool/finalize_web.py fills VERSION and PRECACHE at build time.
// Each version has its own cache, so a running app never mixes files from two builds.
// A new version installs in the background and takes over on the next open.
const VERSION = "279c271222febb0e";
const PRECACHE = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/assets/data/audio_packs.json", "assets/assets/data/branch_stories.json", "assets/assets/data/char_academy.json", "assets/assets/data/charinfo.json", "assets/assets/data/component_py.json", "assets/assets/data/culture.json", "assets/assets/data/culture_guides.json", "assets/assets/data/dialogues.json", "assets/assets/data/env_templates.json", "assets/assets/data/hsk.json", "assets/assets/data/hsk1_units.json", "assets/assets/data/hsk_reader.json", "assets/assets/data/lessons.json", "assets/assets/data/live_conversations.json", "assets/assets/data/living_stories.json", "assets/assets/data/pinyin.json", "assets/assets/data/sentence_builder.json", "assets/assets/data/strokes.json", "assets/assets/data/tone_guides.json", "assets/assets/data/tone_words.json", "assets/assets/data/travel.json", "assets/assets/data/videos.json", "assets/assets/data/world.json", "assets/assets/data/writing_lab.json", "assets/assets/data/writing_order.json", "assets/assets/fonts/Inter-300.ttf", "assets/assets/fonts/Inter-500.ttf", "assets/assets/fonts/Inter-600.ttf", "assets/assets/fonts/NotoNaskhArabic-700.ttf", "assets/assets/fonts/NotoSerifSC-400.ttf", "assets/assets/fonts/NotoSerifSC-600.ttf", "assets/assets/fonts/NotoSerifSC-900.ttf", "assets/assets/fonts/Vazirmatn-300.ttf", "assets/assets/fonts/Vazirmatn-400.ttf", "assets/assets/fonts/Vazirmatn-500.ttf", "assets/assets/fonts/Vazirmatn-700.ttf", "assets/assets/fonts/Vazirmatn-800.ttf", "assets/assets/home/culture.webp", "assets/assets/home/games.webp", "assets/assets/home/library.webp", "assets/assets/home/path.webp", "assets/assets/home/stories.webp", "assets/assets/home/world.webp", "assets/assets/home/writing.webp", "assets/assets/tone_world/world/home_card.webp", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/flutter_map/lib/assets/flutter_map_logo.png", "assets/packages/flutter_map/lib/assets/fonts/icons/AttributionLayerInfoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/packages/record_web/assets/js/record.worklet.js", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "index.html", "main.dart.js", "main.dart.js_1.part.js", "main.dart.js_10.part.js", "main.dart.js_2.part.js", "main.dart.js_3.part.js", "main.dart.js_4.part.js", "main.dart.js_5.part.js", "main.dart.js_6.part.js", "main.dart.js_7.part.js", "main.dart.js_8.part.js", "main.dart.js_9.part.js", "manifest.json"];
const CACHE = 'cn-' + VERSION;
// Flutter picks its Chromium build of the graphics engine in Chromium browsers, the generic one elsewhere.
const ENGINE = (self.navigator.userAgentData ? 'canvaskit/chromium/' : 'canvaskit/');

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One by one, so a missing file never stops the install.
    const urls = [...PRECACHE, ENGINE + 'canvaskit.js', ENGINE + 'canvaskit.wasm'];
    await Promise.all(urls.map((url) => cache.add(new Request(url, { cache: 'no-cache' })).catch(() => {})));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('cn-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith('/sw.js')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? './' : req;
    const hit = await cache.match(key, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.status === 200 && res.type === 'basic') cache.put(key, res.clone()).catch(() => {});
    return res;
  })());
});
