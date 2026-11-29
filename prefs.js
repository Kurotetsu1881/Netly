/* Tema ve yazı boyutunu sayfa çizilmeden önce uygular (açılışta renk titremesini önler). */
(function () {
  try {
    var p = JSON.parse(localStorage.getItem('netly.prefs') || '{}') || {}, r = document.documentElement;
    if (['light', 'dark', 'ocean', 'sunset', 'emerald'].indexOf(p.theme) > -1) r.setAttribute('data-theme', p.theme);
    if (['xs', 's', 'l'].indexOf(p.fs) > -1) r.setAttribute('data-fs', p.fs);
  } catch (e) { /* yok say */ }
})();
