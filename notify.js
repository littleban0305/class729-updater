// 老師網站的系統通知（Windows、手機右下角或通知列跳出來的那種）。
// 網站分頁要開著才收得到；可以切到別的分頁或縮小。
(function () {
  var registration = null;
  function supported() {
    return 'Notification' in window && 'serviceWorker' in navigator;
  }
  function worker() {
    if (!registration) registration = navigator.serviceWorker.register('notify_sw.js', { scope: './notify/' });
    return registration;
  }
  // 'granted' 可以跳通知、'default' 還沒問過、'denied' 被封鎖、'unsupported' 不支援
  window.notify729State = function () {
    return supported() ? Notification.permission : 'unsupported';
  };
  window.notify729Ask = async function () {
    if (!supported()) return 'unsupported';
    var answer = await Notification.requestPermission();
    if (answer === 'granted') await worker();
    return answer;
  };
  window.notify729Show = async function (title, body, tag) {
    if (window.notify729State() !== 'granted') return false;
    try {
      var r = await worker();
      for (var i = 0; i < 50 && !r.active; i++) await new Promise(function (ok) { setTimeout(ok, 100); });
      await r.showNotification(title, { body: body, tag: tag, icon: 'icons/Icon-192.png' });
      return true;
    } catch (e) {
      registration = null;
      return false;
    }
  };
})();
