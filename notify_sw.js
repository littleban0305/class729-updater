// 點系統通知時，回到老師網站的分頁（沒開就打開）
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var home = new URL('./', self.location.href).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (pages) {
      for (var i = 0; i < pages.length; i++) {
        if (pages[i].url.indexOf(home) === 0) return pages[i].focus();
      }
      return self.clients.openWindow(home);
    })
  );
});
