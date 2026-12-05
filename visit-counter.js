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
