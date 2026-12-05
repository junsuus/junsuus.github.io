(() => {
  if (location.hostname !== 'junsuus.github.io') return;

  const counter = document.getElementById('home-visit-counter');
  const sessionKey = 'junsu-portfolio-visit-v2';
  const api = 'https://hitscounter.dev/api/';
  const params = new URLSearchParams({
    // Keep the original counter key so the address change preserves visit history.
    url: 'https://junsuus.github.io/junsu.github.io/?metric=site-visits',
    tz: 'Asia/Seoul',
    output: 'json'
  });

  let firstVisit;
  try {
    firstVisit = !sessionStorage.getItem(sessionKey);
    if (firstVisit) sessionStorage.setItem(sessionKey, '1');
  } catch {
    firstVisit = false;
  }
  if (!firstVisit && !counter) return;

  const endpoint = firstVisit ? 'hit' : 'history';
  fetch(api + endpoint + '?' + params, {
    cache: 'no-store',
    keepalive: firstVisit,
    referrerPolicy: 'no-referrer'
  }).then(response => {
    if (!response.ok) throw new Error('Visit count unavailable');
    return response.json();
  }).then(data => {
    if (!counter) return;

    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const parts = Object.fromEntries(date.map(({type, value}) => [type, value]));
    const todayKey = parts.year + '-' + parts.month + '-' + parts.day;
    const row = !firstVisit && Array.isArray(data.history)
      ? data.history.find(item => String(item.hit_date).startsWith(todayKey))
      : null;
    const today = firstVisit ? data.today_hits : row?.hit_count ?? 0;
    const total = data.total_hits;
    if (![today, total].every(Number.isSafeInteger)) return;

    const locale = document.documentElement.lang;
    counter.querySelector('[data-count-today]').textContent = today.toLocaleString(locale);
    counter.querySelector('[data-count-total]').textContent = total.toLocaleString(locale);
    counter.hidden = false;
  }).catch(() => {
    // Keep the page usable if the external counter is unavailable.
  });
})();

(() => {
  if (location.hostname !== 'junsuus.github.io') return;

  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({
    token: '380f88910c4a487d905c875077fc79bf'
  }));
  document.body.append(beacon);
})();

(() => {
  if (location.hostname !== 'junsuus.github.io') return;

  const endpoint = 'https://portfolio-events.junsuus-portfolio.workers.dev/event';

  function recordEvent(event) {
    fetch(endpoint, {
      method: 'POST',
      body: event,
      credentials: 'omit',
      keepalive: true,
      referrerPolicy: 'no-referrer'
    }).catch(() => {
      // Analytics should never block navigation or opening a file.
    });
  }

  const shareSource = new URLSearchParams(location.search).get('via');
  if (shareSource === 'resume' || shareSource === 'application') {
    const key = 'portfolio-share-' + shareSource;
    try {
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        recordEvent(shareSource);
      }
    } catch {
      recordEvent(shareSource);
    }
  }

  function recordLink(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link) return;

    const destination = new URL(link.href);
    if (destination.protocol === 'mailto:') recordEvent('email');
    else if (destination.hostname === 'github.com') recordEvent('github');
    else if (/\.pdf$/i.test(destination.pathname)) recordEvent('pdf');
    else if (link.hasAttribute('download') ||
        (destination.origin === location.origin && destination.pathname.startsWith('/assets/') &&
          !/\.(?:html?|svg|png|jpe?g|webp|gif)$/i.test(destination.pathname))) {
      recordEvent('file');
    }
  }

  document.addEventListener('click', recordLink, { capture: true });
  document.addEventListener('auxclick', recordLink, { capture: true });
})();
