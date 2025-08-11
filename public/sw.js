const CACHE_NAME = 'roy-gaming-v1.0.0';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  'https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=800'
];

// Install Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background Sync for offline data
self.addEventListener('sync', (event) => {
  if (event.tag === 'game-data-sync') {
    event.waitUntil(syncGameData());
  }
});

// Push notifications for game events
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New game data available!',
    icon: 'https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=192',
    badge: 'https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=72',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: '1'
    },
    actions: [
      {
        action: 'explore',
        title: 'View Dashboard',
        icon: 'https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=32'
      },
      {
        action: 'close',
        title: 'Close',
        icon: 'https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=32'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('ROY Gaming Analytics', options)
  );
});

async function syncGameData() {
  try {
    // Sync offline game data when connection is restored
    const response = await fetch('/api/sync-game-data', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timestamp: Date.now(),
        type: 'background-sync'
      })
    });
    
    if (response.ok) {
      console.log('Game data synced successfully');
    }
  } catch (error) {
    console.error('Failed to sync game data:', error);
  }
}
