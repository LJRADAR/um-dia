// Mais um Dia: funciona sem internet (gerado por scripts/montar-site.js)
const BASE = "/um-dia";
const CACHE = '1dia-d4dc68e31f';
const SHELL = BASE + '/';
const PHOTOS = new Set(["praia-amanhecer-01.7a451e8b3af458eedbf5bf7814b99b63.jpg","praia-amanhecer-02.796351330eac4ddeab7761fded6177bd.jpg","praia-amanhecer-03.49b9ecb9b91e68cef8ea9d6e44b561d4.jpg","praia-amanhecer-04.a1caa5315d9c8ea59b1f77b9a4b793b4.jpg","praia-amanhecer-05.25e0be312bd8123c8274d970dadfc400.jpg","praia-amanhecer-06.8a91df7482eda42f9cb8aa0bc75b8aa3.jpg","praia-amanhecer-07.4c662854a36b5503c9fccdd632132c02.jpg","praia-amanhecer-08.760b1a461b23ffced731c07c9410cb5c.jpg","praia-amanhecer-09.4819da666b44c23462c7da4a64efd58f.jpg","praia-amanhecer-10.daf1b487c381a1ecf375815a8236476b.jpg","praia-amanhecer-11.d13c3344f43fc110c804e06358ec33a0.jpg","praia-amanhecer-12.3b6eaec86e0ca26aac558d8e18562e48.jpg","praia-amanhecer-13.9ea17303fcb1579623124eec11e89edd.jpg","praia-amanhecer-14.9e4883cf56262a1b61dc9fc355a291ba.jpg","praia-amanhecer-15.e22c6ed0a3df14e058f6ead24cf75ff3.jpg","praia-dia-01.ee8505bde5e2669b9130deb13ce4bf1b.jpg","praia-dia-02.20d549c47fa51215d0bb7466cd9a8d67.jpg","praia-dia-03.add31921a77deee1c7ef302b65594d0c.jpg","praia-dia-04.e78a364af8d9107913ad0f17b3e627bf.jpg","praia-dia-05.a26b8088b3a9e98d5fe604fd3cde779f.jpg","praia-dia-06.2893818536fbc8096568e417b221e9af.jpg","praia-dia-07.5c1f4f8f055c814fddcfed956ca36e9f.jpg","praia-dia-08.e1669bebdbb33d5a1fa7c8e72b48601e.jpg","praia-dia-09.56c0e6ea0285acbbd28be055d647ecc3.jpg","praia-dia-10.f80b76c4ffdba86982986c35d831f749.jpg","praia-dia-11.6c7086441cbda562489fb5a3ed9f6cb1.jpg","praia-dia-12.d2b5fa87120585f17d8f10437713e857.jpg","praia-dia-13.aeda65e3869685eea8fc0419ee0d3be7.jpg","praia-dia-14.c0a8eda52198f2b480b5d98b40a58305.jpg","praia-dia-15.1b30c7f4a27960745d49291a4c9c5bc4.jpg","praia-entardecer-01.e5497c193f0d32d7a2c3e8d9e1b1d600.jpg","praia-entardecer-02.4e3d9673ba04ac3a65b25c1128a93e96.jpg","praia-entardecer-03.bca3b45261d27718f73480524f1b3b7d.jpg","praia-entardecer-04.7df20feb5307cea13f5ac94b2c533eb3.jpg","praia-entardecer-05.8901a7eafa03fcdd61b06c957bd97568.jpg","praia-entardecer-06.c65221caf71bf1726bd213092cc743fe.jpg","praia-entardecer-07.b7538bf0f563be60ff3862257927a65f.jpg","praia-entardecer-08.1fe24ef272c4148126b2d795959ab94c.jpg","praia-entardecer-09.290ec0123f5afcb69c5a1c95ea536a86.jpg","praia-entardecer-10.399f4a321817cc6e00f886274ba503c0.jpg","praia-entardecer-11.5bba2d2a5a79d6753e6834102b4d2210.jpg","praia-entardecer-12.a0016dafe471f0b100859fc30320fdc8.jpg","praia-entardecer-13.d065e070b6a1a1d9cba5beb1aeefde65.jpg","praia-entardecer-14.01ea14203a05e7396aa0b0d94e9217a8.jpg","praia-entardecer-15.daa57d47dc967de6b43242b286248d02.jpg","praia-noite-01.f893b16d4fac63edfa918440a984eba6.jpg","praia-noite-02.75e0eba0b6a8d84682765b72f440a428.jpg","praia-noite-03.015c79229dc09a22c1be8a0a689d7aca.jpg","praia-noite-04.7e4e9778ec0a9ce92150a1054ff38f6d.jpg","praia-noite-05.a132a112468d6bcbd729c35161e04c32.jpg","praia-noite-06.09934cb9cc0928190bdc5d2dfd5ccc46.jpg","praia-noite-07.3f3a71690a7512841a0c3c58a7152a1f.jpg","praia-noite-08.6a2d9773bf14f84a71da2de29453c8be.jpg","praia-noite-09.afdcbe15de199e78061c4b6525c32573.jpg","praia-noite-10.32a44c3c6bb01ce27e6d51a5673edb10.jpg","praia-noite-11.cd95170a6fdff86e68f4225746400eb5.jpg","praia-noite-12.5d891e0eb6f22e6e109532af1e8801af.jpg","praia-noite-13.467a27024676cef6c15466111344bb7e.jpg","praia-noite-14.619eb57ddae6fbfbbaefc82123861c55.jpg","praia-noite-15.46cecdde3227121d890adca050fce56c.jpg"].map((name) => SHELL + name));
const FILES = [SHELL, BASE + '/manifest.json', BASE + '/icon-192.png', BASE + '/icon-512.png', BASE + '/apple-touch-icon.png', BASE + '/favicon.ico'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('1dia-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SHELL)) return;
  if (PHOTOS.has(url.pathname) && !url.search) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && (res.headers.get('Content-Type') || '').startsWith('image/')) {
        await cache.put(req, res.clone()).catch(() => {});
      }
      return res;
    })());
    return;
  }
  if (req.mode === 'navigate') {
    // Com internet: versão mais nova (e atualiza a cópia). Sem internet: a cópia guardada.
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && url.pathname === SHELL) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(SHELL, copy));
          }
          return res;
        })
        .catch(() => caches.match(SHELL))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
