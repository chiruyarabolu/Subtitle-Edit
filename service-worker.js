const CACHE_NAME = 'subtitle-editor-cache-v1';
const urlsToCache = [
   'subtitle_editor.html',
   'manifest.json',
   'https://cdn.tailwindcss.com',
   'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap',
   'https://fonts.gstatic.com/s/inter/v13/UcCOpg-TfPtH2c3BIhNScw.woff2',
   'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js',
   'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js',
   'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js',
];

self.addEventListener('install', event => {
   event.waitUntil(
       caches.open(CACHE_NAME)
           .then(cache => {
               return cache.addAll(urlsToCache);
           })
   );
});

self.addEventListener('fetch', event => {
   event.respondWith(
       caches.match(event.request)
           .then(response => {
               return response || fetch(event.request);
           })
   );
});
