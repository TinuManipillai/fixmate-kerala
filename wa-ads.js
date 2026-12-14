/* FixMate: when a visitor comes from Google Ads, WhatsApp messages say which service and that they came from Google Ads.
   Google Ads campaigns add ?src=google_ads&svc=<Service name> to the landing URL (Final URL suffix).
   Visits with a gclid/gbraid/wbraid (auto tagging) also count as Google Ads. Remembered for 30 days. */
(function () {
  var KEY = 'fm_ad_src', DAYS = 30, TAG = '(From Google Ads)';
  var p = new URLSearchParams(location.search), d = null;
  var fromAds = p.get('src') === 'google_ads' || p.has('gclid') || p.has('gbraid') || p.has('wbraid') ||
    /google/i.test(p.get('utm_source') || '') && /cpc|paid|ads/i.test(p.get('utm_medium') || 'cpc');
  if (fromAds) {
    d = { svc: (p.get('svc') || '').trim(), t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  } else {
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (d && Date.now() - d.t > DAYS * 864e5) d = null;
  }
  if (!d) return;

  function pageService() {
    var m = location.pathname.match(/\/([a-z0-9-]+)-north-paravur(\.html)?$/);
    if (!m) return '';
    return m[1].split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
  }
  var service = d.svc || pageService() || 'your home services';

  function fix(a) {
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me/') < 0 || a.dataset.fmAd) return;
    var u; try { u = new URL(href, location.href); } catch (e) { return; }
    var text = u.searchParams.get('text') || '';
    if (text.indexOf(TAG) > -1) return;
    if (text.length > 160) text = text + '\n' + TAG;              /* booking details: keep them, add the source */
    else text = 'Hi FixMate Kerala, I am interested in ' + service + '. ' + TAG;
    u.searchParams.set('text', text);
    a.setAttribute('href', u.toString());
    a.dataset.fmAd = '1';
  }
  function fixAll() { document.querySelectorAll('a[href*="wa.me/"]').forEach(fix); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) fix(a);
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixAll); else fixAll();
})();
