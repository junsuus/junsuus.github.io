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

  const measurementId = 'G-94GTR130C0';
  const consentKey = 'portfolio-analytics-consent';
  const disableKey = 'ga-disable-' + measurementId;
  const isEnglish = document.documentElement.lang === 'en';
  const copy = isEnglish ? {
    settings: 'Analytics preferences',
    notice: 'With your permission, Google Analytics uses site analytics cookies to measure visits and referral sources. Google Signals may use Google cookies or identifiers to associate visit data with your signed-in Google Account for aggregate age and gender reporting. You can withdraw permission here at any time.',
    privacy: 'How Google uses this data',
    activity: 'View or delete linked activity',
    allow: 'Allow analytics',
    refuse: 'Decline analytics'
  } : {
    settings: '방문 통계 설정',
    notice: '동의하시면 Google Analytics가 이 사이트의 분석 쿠키를 사용해 방문과 유입 경로를 집계합니다. Google 신호 데이터는 Google 쿠키 또는 식별자를 사용해 방문 데이터를 로그인한 Google 계정 정보와 연결하여 연령대·성별을 집계할 수 있습니다. 이 설정에서 언제든 동의를 철회할 수 있습니다.',
    privacy: 'Google의 데이터 사용 안내',
    activity: '연결된 활동 조회·삭제',
    allow: '통계 수집 허용',
    refuse: '통계 수집 거부'
  };

  const denied = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  };
  let choice = null;
  try {
    choice = localStorage.getItem(consentKey);
  } catch {
    // The current page can still honor an explicit choice.
  }
  window[disableKey] = choice !== 'granted';
  let tagLoaded = false;

  const footer = document.querySelector('.site-footer .wrap');
  const settings = document.createElement('button');
  settings.setAttribute('aria-controls', 'analytics-preferences');
  (footer || document.body).append(settings);

  const panel = document.createElement('aside');
  panel.id = 'analytics-preferences';
  panel.setAttribute('aria-label', copy.settings);
  panel.style.cssText = 'position:fixed;inset:auto 1rem 1rem auto;z-index:10;box-sizing:border-box;max-width:min(29rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);overflow:auto;padding:1rem;background:#fff;color:#10283e;border:1px solid #b3c8d8;border-radius:.5rem;box-shadow:0 .25rem 1rem #10283e33;font:inherit;';
  const notice = document.createElement('p');
  notice.style.margin = '0 0 .5rem';
  notice.textContent = copy.notice;
  const privacy = document.createElement('a');
  privacy.href = 'https://policies.google.com/technologies/partner-sites';
  privacy.target = '_blank';
  privacy.rel = 'noopener noreferrer';
  privacy.textContent = copy.privacy;
  const activity = privacy.cloneNode(false);
  activity.href = 'https://myactivity.google.com/myactivity';
  activity.textContent = copy.activity;
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem;';
  const allow = document.createElement('button');
  const refuse = document.createElement('button');
  for (const [button, label] of [[settings, copy.settings], [allow, copy.allow], [refuse, copy.refuse]]) {
    button.type = 'button';
    button.textContent = label;
    button.style.cssText = 'font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:.25rem;padding:.3rem .55rem;cursor:pointer;';
  }
  actions.append(allow, refuse);
  panel.append(notice, privacy, ' · ', activity, actions);
  document.body.append(panel);

  function showSettings(visible) {
    panel.hidden = !visible;
    settings.setAttribute('aria-expanded', String(visible));
  }

  function gtag() { window.dataLayer.push(arguments); }

  function loadAnalytics() {
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    if (!tagLoaded) gtag('consent', 'default', denied);
    gtag('consent', 'update', { ...denied, analytics_storage: 'granted', ad_storage: 'granted' });
    if (tagLoaded) return;
    tagLoaded = true;
    gtag('js', new Date());
    gtag('config', measurementId, { allow_ad_personalization_signals: false });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  function saveChoice(next) {
    const previous = choice;
    choice = next;
    try {
      localStorage.setItem(consentKey, choice);
    } catch {
      // The opt-out flag still stops collection on this page.
    }
    showSettings(false);
    settings.focus();
    if (choice === 'granted' && previous !== 'granted') loadAnalytics();
    if (choice === 'denied') {
      window[disableKey] = true;
      if (tagLoaded) gtag('consent', 'update', denied);
    }
  }

  settings.addEventListener('click', () => {
    showSettings(panel.hidden);
    if (!panel.hidden) allow.focus();
  });
  allow.addEventListener('click', () => saveChoice('granted'));
  refuse.addEventListener('click', () => saveChoice('denied'));
  showSettings(choice !== 'granted' && choice !== 'denied');
  if (choice === 'granted') loadAnalytics();
})();
