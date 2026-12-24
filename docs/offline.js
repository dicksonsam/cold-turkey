// Keeps a complete copy of the game on the phone so that it opens without a signal.
// The build fills in VERSION and FILES (see vite.config.ts). A new version is stored in full before the old one is thrown
// away, so an update that is cut off part-way leaves the old copy working.
const VERSION = 'f2bd31d990b8'
const FILES = ["./","./assets/baloo-2-latin-wght-normal-B_TVFhwJ.woff2","./assets/clip-maker-BStpiFs_.js","./assets/index-BqCw8Mkh.css","./assets/index-cOhJs0Qj.js","./assets/luckiest-guy-latin-400-normal-dJClyBWO.woff2","./birds/blaster.webp","./birds/bronze.webp","./birds/charger.webp","./birds/chick.webp","./birds/flyer.webp","./birds/golden.webp","./birds/ninja.webp","./birds/rocket.webp","./birds/runner.webp","./birds/snowballer.webp","./birds/tinhead.webp","./guns/bomb.webp","./guns/candy.webp","./guns/double.webp","./guns/fairy.webp","./guns/grenade.webp","./guns/longjohn.webp","./guns/popper.webp","./guns/repeater.webp","./guns/sprout.webp","./guns/tommy.webp","./icon-192.png","./icon-512.png","./manifest.webmanifest","./places/arena.webp","./places/beach.webp","./places/blizzard.webp","./places/eggfarm.webp","./places/farm.webp","./places/fortress.webp","./places/funfair.webp","./places/garden.webp","./places/graveyard.webp","./places/highstreet.webp","./places/lake.webp","./places/leftovers.webp","./places/newyear.webp","./places/pinewood.webp","./places/railway.webp","./places/rooftops.webp","./places/slopes.webp","./places/village.webp"]
const STORE = `cold-turkey-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(STORE).then((store) => store.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith('cold-turkey-') && name !== STORE).map((name) => caches.delete(name))))
      .catch(() => undefined)
      .then(() => self.clients.claim()),
  )
})

/** A stored copy, or undefined. Trouble with storage never stops the game loading from the network. */
const kept = (request) => caches.open(STORE).then((store) => store.match(request, { ignoreSearch: true })).catch(() => undefined)

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    // The page itself comes from the network when there is one, so that new versions show up straight away.
    if (request.mode === 'navigate') {
      try {
        return await fetch(request)
      } catch (error) {
        const page = await kept('./')
        if (page) return page
        throw error
      }
    }
    return (await kept(request)) ?? fetch(request)
  })())
})
