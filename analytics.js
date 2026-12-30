// Публичный номер счётчика не даёт доступа к отчётам.
(() => {
  const counter = 116407476;
  if (!Number.isSafeInteger(counter) || counter <= 0 ||
      location.origin !== 'https://bars.ltstripes.com' || window.top !== window.self) return;

  // Храним в памяти только разрешённую метку входа. Согласие могут дать уже на маршруте.
  const source = new URLSearchParams(location.search).get('utm_source');
  const entry = ['telegram','instagram','friends'].includes(source) ? source : null;
  const current = () => window.guideRoute || {id:'home', title:document.title, stops:[]};
  const goals = new Set(['map_stop','map_zoom','map_out','bar_open','bar_instagram','bar_source',
    'review_telegram','review_instagram','game_hint','walk_all','here_menu','here_copy','here_native',
    'walk_leg','walk_crossing','walk_navigate','walk_evening','walk_sight','share_menu','share_copy','share_native']);
  const key = 'guide:metrica:v1';
  const preferences = document.createElement('details');
  preferences.className = 'metrics';
  preferences.innerHTML = `
    <summary>Настройки статистики</summary>
    <p>Можно считать посещения и клики по маршрутам? Яндекс Метрика использует cookie и сведения об устройстве.
    Запись экрана выключена. Отказ не помешает пользоваться картой.
    <a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">О данных</a></p>
    <button type="button" value="yes">Разрешаю</button>
    <button type="button" value="no">Без статистики</button>`;
  document.querySelector('footer').append(preferences);
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Без хранилища выбор действует на этой странице. */ }
  preferences.open = !saved;
  let active = false;
  const optOut = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  if (optOut) {
    preferences.textContent = 'Статистика выключена настройками браузера.';
    return;
  }
  function enable() {
    if (active) return;
    active = true;
    const ym = window.ym = function () { (ym.a ||= []).push(arguments); };
    ym.l = Date.now();
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.append(tag);
    ym(counter, 'init', {
      defer:true, webvisor:false, clickmap:false, trackLinks:false,
      accurateTrackBounce:false, disableYtm:true, ecommerce:false
    });
    let first = true;
    window.guideView = () => {
      if (!active) return;
      const route = current();
      const page = new URL(location.pathname, location.origin);
      if (route.id !== 'home') page.searchParams.set('route', route.id);
      if (first && entry) page.searchParams.set('utm_source', entry);
      window.ym(counter, 'hit', page.href, { title:route.title, params:{ route:route.id } });
      first = false;
    };
    window.guideView();
    window.guideEvent = (event, stop, sight) => {
      if (!active || !goals.has(event)) return;
      const route = current();
      const params = { route:route.id };
      if (route.stops.some(place => place.id === stop)) params.bar = stop;
      if (event === 'walk_sight' && window.guideWalk?.sights.some(item => item.id === sight)) params.sight = sight;
      window.ym(counter, 'reachGoal', event, params);
    };
    // Карточка по прямой ссылке могла открыться до инициализации счётчика.
    const opened = current().stops.find(place => '#' + place.id === location.hash);
    if (opened && document.querySelector('#bar[open]')) window.guideEvent('bar_open', opened.id);
  }
  function choose(value) {
    try { localStorage.setItem(key, value); } catch { /* Выбор не сохранится после ухода. */ }
    preferences.open = false;
    if (value === 'yes') enable();
    else if (active) {
      active = false;
      location.reload();
    }
  }
  for (const button of preferences.querySelectorAll('button')) {
    button.addEventListener('click', () => choose(button.value));
  }
  if (saved === 'yes') enable();
})();
