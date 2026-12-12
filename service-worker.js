var cacheName = 'skillspace-v1';
var cacheFiles = [
    "index.html",
    "products.js",
    "styles.css",
    "skillspace.webmanifest",
    "images/course-hero.jpg",
    "images/favicon.svg",
    "images/products/course-arabic.jpg",
    "images/products/course-art.jpg",
    "images/products/course-badminton.jpg",
    "images/products/course-basketball.jpg",
    "images/products/course-cricket.jpg",
    "images/products/course-dance.jpg",
    "images/products/course-football.jpg",
    "images/products/course-music.jpg",
    "images/products/course-padel.jpg",
    "images/products/course-robotics.jpg",
    "images/products/course-swimming.jpg",
    "images/products/course-tennis.jpg",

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