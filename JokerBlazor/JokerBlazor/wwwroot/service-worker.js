// Development service worker: no caching, so `dotnet run` always serves
// fresh files. The published build swaps in service-worker.published.js
// (see the ServiceWorker item in JokerBlazor.csproj).
self.addEventListener('fetch', () => {});
