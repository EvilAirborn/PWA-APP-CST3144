var cacheName = 'skillspace-v2';
var cacheFiles = [
    "index.html",
    "products.js",
    "styles.css",
    "skillspace.webmanifest",
    "image/course-hero.jpg",
    "image/favicon.svg",
    "image/products/course-arabic.jpg",
    "image/products/course-art.jpg",
    "image/products/course-badminton.jpg",
    "image/products/course-basketball.jpg",
    "image/products/course-cricket.jpg",
    "image/products/course-dance.jpg",
    "image/products/course-football.jpg",
    "image/products/course-music.jpg",
    "image/products/course-padel.jpg",
    "image/products/course-robotics.jpg",
    "image/products/course-swimming.jpg",
    "image/products/course-tennis.jpg",

];
self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
    e.waitUntil(
        caches.open(cacheName).then((cache) => {
            console.log('[Service Worker] Caching all the files');
            return cache.addAll(cacheFiles);
            })
        );
    });
self.addEventListener('fetch', function (e) {
    e.respondWith(
        caches.match(e.request).then(function (r) {
            // Download the file if it is not in the cache,
            return r || fetch(e.request).then(function (response) {
                // add the new file to cache
                return caches.open(cacheName).then(function (cache) {
                    cache.put(e.request, response.clone());
                    return response;
                });
            });
        })
    );
});