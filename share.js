// Облачное превью личное. Даже при HTTPS ссылку на него не отправляем.
(() => {
  if (!document.querySelector('[data-share]')) return;
  const here = document.querySelector('#bar .here');
  const publicBase = document.querySelector('meta[name="guide-public-url"]')?.content || 'https://bars.ltstripes.com/';
  const alias = document.querySelector('meta[name="guide-alias"]');

  function publicLink(route, stop) {
    // Разрешены только корень указанной публикации и её index.html, без архива.
    const path = location.pathname.replace(/\/index\.html$/, '/');
    const current = location.origin + path;
    if (!here || location.protocol !== 'https:' || !path.endsWith('/') ||
        (current !== publicBase && current !== alias?.content)) return '';
    // Пока выпускается сертификат, не уводим друзей с работающего адреса.
    const url = new URL(alias?.hasAttribute('data-pending-dns') ? current : publicBase);
    url.searchParams.set('route', route.id);
    url.searchParams.set('utm_source', 'friends');
    if (stop) url.hash = stop.id;
    return url.href;
  }

  function routeMessage(route) {
    const title = route.title + ' · ' + route.city;
    const stops = route.stops.map(({ name, address }, i) =>
      (i + 1) + '. ' + name + (address ? ' — ' + address : ''));
    const walk = window.guideWalk;
    const summary = walk ? [walk.distance + ' · около ' + walk.duration + ' пешком без остановок'] : [];
    const season = route.season && window.winterGuide ? window.winterGuide.share(route,walk) : [];
    if (walk) walk.legs.forEach((leg,i) => { stops[i] += '\n   ↓ ' + leg.short; });
    if (route.season) {
      const split = route.stops.findIndex(s => s.id === route.season.breakAfter);
      if (walk) stops[split] += ' (если идёте за один раз)';
      stops[split+1] = '\n' + stops[split+1];
    }
    const link = publicLink(route);
    if (link) summary.push(link);
    const text = [title, ...summary, '', ...season, ...stops, '', 'Перед выходом проверь часы работы.'].join('\n');
    return {title, text, note:link ? 'Ссылка откроет маршрут со всеми остановками.' :
      'В сообщении будут названия и адреса всех остановок по порядку.'};
  }

  function meetingMessage(route, index) {
    const stop = route.stops[index];
    // Организация или короткая ссылка на точку бара вместо длинной поисковой строки.
    const point = window.guideLocations?.[stop.id];
    const card = publicLink(route, stop);
    let url = card || stop.mapUrl;
    if (!card && point && !url.startsWith('https://yandex.ru/maps/org/')) {
      url = 'https://yandex.ru/maps/?pt=' + point.join(',') + '&z=18';
    }
    const title = 'Мы здесь! «' + stop.name + '»';
    const lines = [title, route.title + ' · №' + (index + 1) + ' из ' + route.stops.length,
      route.city + ', ' + stop.address];
    if (stop.entrance) lines.push(stop.entrance);
    return {
      title, id:stop.id, text:[...lines, '', url].join('\n'),
      note:card ? 'Ссылка откроет карточку бара в маршруте.' : 'Ссылка откроет бар в Яндекс Картах.'
    };
  }

  const dialog = document.createElement('dialog');
  dialog.id = 'guide-share';
  dialog.setAttribute('aria-labelledby', 'share-heading');
  dialog.innerHTML = `
    <div class="g-head"><strong id="share-heading">Отправить маршрут</strong>
      <button type="button" aria-label="Закрыть" class="g-close">×</button></div>
    <p class="g-note"></p>
    <textarea aria-label="Текст маршрута" readonly></textarea>
    <div class="g-actions"><button type="button" class="g-copy">Копировать текст</button>
      <button type="button" class="g-send">Поделиться…</button></div>
    <div class="g-result" role="status"></div>`;
  const style = document.createElement('style');
  style.textContent = `
    #guide-share {color-scheme:light;box-sizing:border-box;margin:auto;border:0;padding:20px;border-radius:20px;
      background:#fffdf7;color:#172320;width:min(440px,94vw);max-height:90dvh;
      font:16px/1.4 system-ui,sans-serif;letter-spacing:normal;text-align:left;text-transform:none}
    #guide-share::backdrop {background:rgba(10,15,16,.65)}
    #guide-share .g-head,#guide-share .g-actions {display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
    #guide-share strong {font:700 18px/1.2 system-ui,sans-serif}
    #guide-share button {position:static;box-sizing:border-box;color:white;cursor:pointer;min-height:44px;
      padding:10px 14px;background:#17372d;border:0;border-radius:12px;font:600 14px/1.2 system-ui,sans-serif;
      text-transform:none;letter-spacing:normal}
    #guide-share button[hidden] {display:none}
    #guide-share .g-actions button {flex:1 1 auto}
    #guide-share .g-close {color:#172320;background:transparent;font-size:28px;padding:0;width:44px}
    #guide-share .g-note,#guide-share .g-result {margin:8px 0;color:#47534c;font:14px/1.4 system-ui,sans-serif}
    #guide-share .g-result:empty {margin:0}
    #guide-share textarea {color:#172320;resize:vertical;border-radius:10px;padding:12px;background:#f7f5ef;
      border:1px solid #cacac5;width:100%;height:min(280px,40dvh);box-sizing:border-box;
      font:16px/1.42 system-ui,sans-serif;display:block;margin:14px 0}
  `;
  // У архивных макетов собственные стили. Для «Афиши» диалог оформлен в guide.css.
  if (!here) document.head.append(style);
  else dialog.querySelector('.g-head').prepend(document.querySelector('.brand svg').cloneNode(true));
  document.body.append(dialog);
  const message = dialog.querySelector('textarea');
  const result = dialog.querySelector('.g-result');
  const send = dialog.querySelector('.g-send');
  send.hidden = typeof navigator.share !== 'function';
  let current;
  function track(action) {
    window.guideEvent?.((current.id ? 'here_' : 'share_') + action, current.id);
  }
  for (const trigger of document.querySelectorAll('[data-share]')) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => {
      const route = window.guideRoute;
      const meeting = trigger === here;
      const index = meeting ? route.stops.findIndex(stop => stop.id === trigger.dataset.stop) : -1;
      if (meeting && index < 0) return;
      current = meeting ? meetingMessage(route,index) : routeMessage(route);
      dialog.dataset.mode = meeting ? 'here' : 'route';
      dialog.querySelector('#share-heading').textContent = meeting ? 'Мы здесь!' : 'Отправить маршрут';
      dialog.querySelector('.g-note').textContent = current.note;
      message.setAttribute('aria-label', meeting ? 'Сообщение для друга' : 'Текст маршрута');
      message.value = current.text;
      result.textContent = '';
      dialog.showModal();
      if (meeting) {
        message.style.height = 'auto';
        message.style.height = message.scrollHeight + 4 + 'px';
      } else message.style.height = '';
      message.scrollTop = dialog.scrollTop = 0;
      track('menu');
    });
  }
  if (here) here.hidden = false;
  dialog.querySelector('.g-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.g-copy').addEventListener('click', async () => {
    const request = current;
    try {
      await navigator.clipboard.writeText(request.text);
      if (request !== current || !dialog.open) return;
      result.textContent = 'Готово, можно вставить в чат.';
      track('copy');
    } catch {
      if (request !== current || !dialog.open) return;
      message.focus();
      message.select();
      result.textContent = 'Текст выделен. Выбери «Копировать» в меню устройства.';
    }
  });
  send.addEventListener('click', async () => {
    const request = current;
    try {
      await navigator.share({ title:request.title, text:request.text });
      if (request !== current || !dialog.open) return;
      track('native');
      dialog.close();
    } catch (err) {
      if (request !== current || !dialog.open || err.name === 'AbortError') return;
      result.textContent = 'Меню отправки недоступно. Скопируй текст.';
    }
  });
})();
