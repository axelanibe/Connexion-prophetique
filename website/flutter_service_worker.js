'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"canvaskit/skwasm.js.symbols": "96263e00e3c9bd9cd878ead867c04f3c",
"canvaskit/skwasm.wasm": "828c26a0b1cc8eb1adacbdd0c5e8bcfa",
"canvaskit/chromium/canvaskit.wasm": "ea5ab288728f7200f398f60089048b48",
"canvaskit/chromium/canvaskit.js": "b7ba6d908089f706772b2007c37e6da4",
"canvaskit/chromium/canvaskit.js.symbols": "e115ddcfad5f5b98a90e389433606502",
"canvaskit/canvaskit.wasm": "e7602c687313cfac5f495c5eac2fb324",
"canvaskit/canvaskit.js": "26eef3024dbc64886b7f48e1b6fb05cf",
"canvaskit/canvaskit.js.symbols": "efc2cd87d1ff6c586b7d4c7083063a40",
"canvaskit/skwasm.js": "ac0f73826b925320a1e9b0d3fd7da61c",
"flutter.js": "4b2350e14c6650ba82871f60906437ea",
"flutter_bootstrap.js": "25ff42c6c6448155214b89ebe3f78bb8",
"index.html": "4e1475129c580674e8f338ec73752d7c",
"/": "4e1475129c580674e8f338ec73752d7c",
"main.dart.js_4.part.js": "06071ed5925737832650ff0f2891672f",
"main.dart.js_3.part.js": "9b9fe08654349073d438c6e63c59ce24",
"main.dart.js_2.part.js": "aa1b5ddece92b11e77a5abe5b1834ffc",
"main.dart.js_1.part.js": "af405c604741069f2f35632d8110a8a8",
"main.dart.js": "b85198105c9afb163070bd638afd9c22",
"version.json": "5c23486e90511f48ba97c689bb15c4cc",
"assets/assets/logo.png": "5601db0373cb66777fce0065f2d6bc6e",
"assets/assets/affiche_kairos_2027.jpg": "2d1deb2d49d2d2f65f8474eeedffe719",
"assets/assets/cp_monogram.png": "c0089a0e2ed005ecf66bd51d01c5f437",
"assets/assets/audio/cloche-priere.wav": "4bf231c1db1e9f44542bdef5f7ace8f4",
"assets/assets/audio/sonnerie-appel.wav": "0b4aa7c1f2b68ce03569813e969a4a24",
"assets/assets/audio/tonalite-appel.wav": "53139b2dd417c1cae321faed82ec692c",
"assets/assets/audio/annonce-camp-national-2027-voix-off.mp3": "d4b23152a9611462669e5216d35f6b6b",
"assets/assets/audio/sonnerie-appel-cp-melodie.wav": "6912721db4868da402f1b7da49bd7efb",
"assets/assets/audio/sonnerie-appel-cp-carillon.wav": "fb43cd507f68166182455a9a1aae79e1",
"assets/assets/audio/son-message-ding-dong.wav": "c64a700394759d63c57de6bb8f83c64f",
"assets/assets/audio/son-message-trois-notes.wav": "e0b1051c561ca010e273a6c0d9e1ce1d",
"assets/assets/logo_entete.jpg": "b71c7acf39a0920d9ea23c6aaa942039",
"assets/assets/ouverture_priere.jpg": "eb396b76558e9d95c335a9a50b43319b",
"assets/assets/logo_bleu.png": "136fa47c0d90417b368870bf405f44c3",
"assets/assets/vitrine/campagne-jesus-pour-ecole-ivoirienne-drogue-non.jpg": "e0ffe13fdfd1b870f7e482bd1c09a75b",
"assets/assets/vitrine/campagne-jesus-pour-ecole-ivoirienne-drogue-seringues.jpg": "02f085968c526c8363970d6d572aefcf",
"assets/assets/vitrine/campagne-jesus-pour-ecole-ivoirienne-grossesse.jpg": "07571f99427726def38fe0c7a6feed41",
"assets/assets/vitrine/distribution-repas-cour.jpg": "75a1191e70f85f0259ab4c7a388ac5fe",
"assets/assets/vitrine/distribution-repas-file.jpg": "393e247800bd8ca4599a5248281b955e",
"assets/assets/vitrine/sensibilisation-animatrice-micro.jpg": "f51593c090209a1acad735ec48aabae3",
"assets/assets/vitrine/boost-priere.jpg": "cd21c649b7950862b01ddf996bac87fc",
"assets/assets/vitrine/boost-foule.jpg": "4c55e4a7d13a00ecc615fc66e8d1378c",
"assets/assets/vitrine/boost-groupe.jpg": "1cb8c87bf5c1075953e51ea563cd2a43",
"assets/assets/vitrine/boost-orateur.jpg": "82cb2d2990e1c1299f9e4b6ad4922298",
"assets/assets/littre/a.json": "1e8e1d23450e9c1d7ce58441cbfd7bf7",
"assets/assets/littre/b.json": "44ba729202e56da2c17be9e22ecff6b9",
"assets/assets/littre/c.json": "18ef5f2552122a266431eb952d3b082f",
"assets/assets/littre/d.json": "686df7e7a8d846de790be5e21a02e46d",
"assets/assets/littre/e.json": "dda8d3233d86f77ae6be8abfc43ab6b6",
"assets/assets/littre/f.json": "0307dd9dc345e56c3d975e475351deb8",
"assets/assets/littre/g.json": "11a50cdb52be7274ace40710f08fd199",
"assets/assets/littre/h.json": "4fa05f66360c3d6cff703d2ed7cccf1b",
"assets/assets/littre/i.json": "95b6ecbacb70d16866388b012b2d76ea",
"assets/assets/littre/j.json": "e0f85e3b96b69a6e3dcaa3de9f322381",
"assets/assets/littre/k.json": "f2fa8a5d8ee22a796ac6b00ae9a283d7",
"assets/assets/littre/l.json": "e921bfe15deddfad6ddd1d307b7c7d0a",
"assets/assets/littre/m.json": "9104eaf489b8e8fac415917df43412e4",
"assets/assets/littre/n.json": "36c82556dc08b8f5cde57b32b27067b6",
"assets/assets/littre/o.json": "bbb5106417d3284b14dfb69decf05a91",
"assets/assets/littre/oe.json": "120f3b9745b43424f4dbaca6a902e609",
"assets/assets/littre/p.json": "1944504092369a6d4d3af9ab2c4569c0",
"assets/assets/littre/q.json": "74701cc6c3d3bc581bd1207eed349241",
"assets/assets/littre/r.json": "9d2e21e0e5e66893e91cfc7ed5609369",
"assets/assets/littre/s.json": "20bc576f9defa3a918de1ee15fd389d4",
"assets/assets/littre/t.json": "7c48deae56e3b94ac675c031e862a147",
"assets/assets/littre/u.json": "39698b8785eaf1feb97c6e0835da660f",
"assets/assets/littre/v.json": "2802cdfffa3ace791496085aa4fd4d60",
"assets/assets/littre/w.json": "a4c50ff3e359c002f8891d26756522d7",
"assets/assets/littre/x.json": "c81f4ff2803fc587791bb3d186a39305",
"assets/assets/littre/y.json": "5fed7a78a5c019c4144725e0c6740a5f",
"assets/assets/littre/z.json": "7bc23944af5a7027e3139fb9d469626a",
"assets/assets/bible.json": "da72631efad9ebe5f010f1caa1577d45",
"assets/assets/strong_hebrew.json": "7598e3c4d56a666924d2546e32c2d58d",
"assets/assets/strong_greek.json": "051a3e5b8abfd6aded147fccbc84016c",
"assets/assets/fonts/Cinzel-600.ttf": "6be531243670ee05e67650db29bdcfc0",
"assets/assets/fonts/Cinzel-700.ttf": "0666c3fe7455032d2860cb8b051a0126",
"assets/assets/fonts/Cinzel-500.ttf": "c70cf1e816866ab6e333e599337657eb",
"assets/assets/fonts/PlusJakartaSans-700.ttf": "27e2dddcaa225ab8a876d377f0ca1f6a",
"assets/assets/fonts/PlusJakartaSans-500.ttf": "58f95d929fcd37a20c0381d27d499198",
"assets/assets/fonts/PlusJakartaSans-800.ttf": "ef641ae7d7e0fbcc7a88009d45a4f2ca",
"assets/assets/fonts/PlusJakartaSans-600.ttf": "5b49e100ade0113f4999effa3daa94da",
"assets/assets/fonts/PublicSans-400.ttf": "f3d72f8281fc9d3e3172b1409148f582",
"assets/assets/fonts/Lora-500.ttf": "af1a36b103ca741cb7f5a9eb19a1547e",
"assets/assets/fonts/PublicSans-600.ttf": "f7964efebc63ef3c6c4231dd93603dae",
"assets/assets/fonts/PublicSans-700-Italic.ttf": "f9c2592b6199616262d401c04243d81c",
"assets/assets/fonts/Lora-700.ttf": "40249a5ca0df647d408cacddfe32a99d",
"assets/assets/fonts/Outfit-500.ttf": "150d36f024678f4c09e101b566637e20",
"assets/assets/fonts/Lora-600.ttf": "cf3bce3354a7047dbeeb544c85dde5db",
"assets/assets/fonts/PublicSans-500.ttf": "374244cc6b435cf3421c9b87f3cd2733",
"assets/assets/fonts/PublicSans-700.ttf": "e2802aeff8d8dfe846cfc816b632d07f",
"assets/assets/fonts/Outfit-400.ttf": "90621ea13ee3acf08e9bafa84e8e6176",
"assets/assets/fonts/PlusJakartaSans-400.ttf": "45eb28d57b53083cfc23bbce76303e44",
"assets/assets/fonts/PublicSans-400-Italic.ttf": "24cdd971217bd708a71ab17da8e77024",
"assets/assets/fonts/Outfit-800.ttf": "5300a0afa50732c3ffa470ac29592496",
"assets/assets/fonts/Outfit-700.ttf": "2cdea32f18517bfd824ebdb71e2392c1",
"assets/assets/fonts/Lora-400.ttf": "a0cce8edf6589195c02b931d7e9b11a3",
"assets/assets/fonts/Outfit-600.ttf": "26bb7bffa26ee3c47e5bb3ea80f7137a",
"assets/assets/fonts/PublicSans-800.ttf": "d768539a68011451a2d19d53d30a0b08",
"assets/assets/fonts/Cinzel-800.ttf": "607918f54dd0fd2088dacae16d5afbbd",
"assets/assets/fonts/Lora-400-Italic.ttf": "05c59b170971abeaac53a74a3abb64df",
"assets/assets/fonts/JetBrainsMono-800.ttf": "9712798250ac156227889b3c0bcf984b",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w200.ttf": "d256c8178348d2afbc8a4a1ac1d7b710",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w500.ttf": "4de5aad377674cde06b64959f521a0bb",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w100.ttf": "73d986a02d9e5562559262e1d6daf7a3",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w600.ttf": "4c40d9c3eee6cbb3857af740dda49f8f",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w400.ttf": "43f25766dafaefdbca4cdd7031106ae3",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w300.ttf": "789087ab696129693097122e7de0acf5",
"assets/packages/lucide_icons_flutter/assets/lucide.ttf": "d74a83004f4c81508a247526fc281f56",
"assets/packages/record_web/assets/js/record.worklet.js": "6d247986689d283b7e45ccdf7214c2ff",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/fonts/MaterialIcons-Regular.otf": "5c4866a21bbd2df8b3fb51fa90d55fdf",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.json": "06881936db17aac72c297ef6ef84ba26",
"assets/AssetManifest.bin": "03725352b9be81c70289ed291412970f",
"assets/AssetManifest.bin.json": "ccf5f979c4cd43db4bc3d4132c58ae20",
"assets/FontManifest.json": "88b16e4d98e388c58c6c676cacad2f80",
"assets/NOTICES": "7592f32518b0a0be4eea9af55ec1aff9",
"manifest.json": "84b2db2ea86a09a3152e2eb903298de3",
"icons/Icon-192.png": "d8b24c661c410ec40dc12c57425c3bc7",
"icons/Icon-512.png": "2596dacd75971175b5a119a95ee616c9",
"icons/Icon-maskable-192.png": "275a915436e7cd63251c328e160683e5",
"icons/Icon-maskable-512.png": "540de3335990d606220692f7c6fd95d7",
"favicon.png": "a8264b0f1963451bdcc9a417e2b77d64"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
