const CACHE = 'cody-v1';
const FILES = ['index.html','city.html','story.html','farm.html','snake.html','race.html','fly.html','memory.html','maze.html','balloons.html','pizza.html','dino.html','quiz.html','fish.html','champions.html','2player.html','quiz2.html','car.html','restaurant.html','target.html','puzzle.html','zombie.html','dress.html','soccer.html','dragon.html','manifest.json''ninja.html','jump.html','bomb.html','memory2.html','space.html','piano.html','fishing.html','castle.html''dream.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
