(() => {
  const $ = selector => document.querySelector(selector);
  const routes = window.guideRoutes;
  const template = $('#route').cloneNode(true);
  const bar = $('#bar');
  const photoUrl = (id, n) => window.guidePhotos?.[id + '-' + n] || `photos/${id}-${n}.webp`;
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#pointer"/></svg>';
  const metro = {family:'Китай-город', craft:'Пушкинская', irish:'Китай-город', winter:'Бауманская'};
  const plural = new Intl.PluralRules('ru');
  const countBars = n => n + ' ' + ({one:'бар', few:'бара', many:'баров'})[plural.select(n)];
  const countRoutes = n => n + ' ' + ({one:'маршрут', few:'маршрута', many:'маршрутов'})[plural.select(n)];

  function titleArt(element, text) {
    const drawing = window.lettering(text);
    element.querySelector('span').textContent = text;
    if (drawing) element.insertAdjacentHTML('beforeend', drawing);
    else element.querySelector('span').className = 'display';
  }

  function showHome() {
    $('#home').hidden = false;
    document.title = 'По барам Москвы · Путеводитель';
    $('footer').append($('.credits'));
    if ($('.ticket')) return;
    titleArt($('.headline h1'), 'По барам Москвы');
    const total = new Set(routes.flatMap(r => r.stops.map(s => s.id))).size;
    $('.tape').innerHTML = countRoutes(routes.length) + '<span>  ✷  </span>' + countBars(total);
    const mug = $('.lead-mug');
    function dress(id) {
      if (id === mug.dataset.outfit) return;
      mug.dataset.outfit = id;
      mug.innerHTML = window.mugArt(id);
    }
    dress('');
    for (const item of routes) {
      const link = document.createElement('a');
      link.href = '?route=' + item.id;
      link.className = 'ticket';
      link.dataset.theme = item.id;
      link.innerHTML = `<div class="mini"><h3><span class="visually-hidden"></span></h3>${window.mugArt(item.id)}</div>
        <div class="ticket-end">
          <span>${countBars(item.stops.length)}</span>
          <span class="metro"><svg viewBox="0 0 24 24" aria-label="Метро" role="img">
            <circle cx="12" cy="12" r="11" fill="var(--ink)"/>
            <path d="m5.5 16 3-9 3.5 6 3.5-6 3 9" fill="none" stroke="var(--paper)" stroke-width="2.4" stroke-linejoin="round"/>
          </svg>${metro[item.id]}</span>
          <span class="go">${arrow}</span>
        </div>`;
      titleArt(link.querySelector('h3'), item.title);
      if (item.season) window.winterGuide?.ticket(link,item.season);
      link.onfocus = link.onpointerenter = () => dress(item.id);
      link.onblur = link.onpointerleave = () => dress('');
      $('.tickets').append(link);
    }
  }
  // Все экраны работают внутри одного HTML. Во встроенном просмотрщике
  // смена URL может быть запрещена, но сами кнопки должны оставаться рабочими.
  let active, view;
  let withHistory = ['http:', 'https:', 'file:'].includes(location.protocol);
  function remember(route, stop, replace = false, fromRoute = false) {
    if (!withHistory) return;
    const state = {route, stop, fromRoute};
    const url = new URL(location.href);
    if (route !== active?.id) url.search = route ? '?route=' + route : '';
    url.hash = stop || '';
    const method = replace ? 'replaceState' : 'pushState';
    try {
      history[method](state, '', url.href);
    } catch {
      // Некоторые браузеры запрещают изменение строки запроса у file://.
      try { history[method](state, ''); } catch { withHistory = false; }
    }
  }

  function display(routeId, stopId) {
    $('#guide-share')?.close();
    const route = routes.find(item => item.id === routeId) || null;
    if (route !== active) {
      bar.close();
      view?.destroy();
      if (active !== undefined) {
        $('footer .credits')?.remove();
        $('#route').replaceWith(template.cloneNode(true));
      }
      active = window.guideRoute = route;
      window.guideWalk = window.guideWalks?.[route?.id];
      $('#home').hidden = Boolean(route);
      $('.city').hidden = Boolean(route);
      $('.share').hidden = !route;
      if (!route) delete document.body.dataset.theme;
      view = route ? showRoute(route) : showHome();
      window.guideView?.();
    }
    const i = route?.stops.findIndex(stop => stop.id === stopId) ?? -1;
    if (i >= 0) view.renderBar(i);
    else bar.close();
  }

  function restore() {
    const state = withHistory && history.state;
    if (state && Object.hasOwn(state, 'route')) display(state.route, state.stop);
    else display(new URLSearchParams(location.search).get('route') || document.body.dataset.start, location.hash.slice(1));
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a.ticket, .other a, a.back, a.brand');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = link.dataset.theme || null;
    if (id !== (active?.id || null)) {
      remember(id, null);
      display(id);
    }
    window.scrollTo(0, 0);
  });
  window.addEventListener('popstate', restore);
  restore();

  function showRoute(route) {
    document.body.dataset.theme = route.id;
    document.title = route.title + ' · ' + route.city + ' · Путеводитель';
    $('#route').hidden = false;
    titleArt($('.hero h1'), route.title);
    $('.hero').insertAdjacentHTML('beforeend', window.mugArt(route.id));
    $('.intro').textContent = route.intro;
    $('.description').textContent = route.description;
    for (const item of routes) {
      if (item === route) continue;
      const link = document.createElement('a');
      link.textContent = item.title;
      link.href = '?route=' + item.id;
      link.dataset.theme = item.id;
      $('.other').append(link);
    }

    const chart = $('.chart');
    const pairs = route.stops.map((stop, i) => {
      const number = i + 1;
      const pin = document.createElement('button');
      pin.className = 'pin';
      pin.textContent = number;
      pin.setAttribute('aria-label', number + '. ' + stop.name);
      pin.setAttribute('aria-controls', 'place-' + stop.id);
      pin.onclick = () => {
        selectStop(i);
        // При прокрутке сам пин может быть виден, а его подпись — уже за краем экрана.
        const label = $('.preview-stop:not([hidden]), .leg-names:not([hidden])');
        if (label.getBoundingClientRect().top < 0) label.scrollIntoView({block:'nearest'});
        window.guideEvent?.('map_stop', stop.id);
      };
      chart.append(pin);

      const story = window.guideStories[stop.id];
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.id = 'place-' + stop.id;
      button.className = 'stop';
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = `<span class="num">${number}</span>
        <span class="summary"><b></b><small></small></span>
        ${story?.photos?.length ? `<img loading="lazy" src="${photoUrl(stop.id,1)}" alt="История и фотографии">` : ''}
        ${arrow}`;
      button.querySelector('b').textContent = stop.name;
      button.querySelector('small').textContent = stop.address;
      button.onclick = () => openBar(i);
      item.append(button);
      $('.stops').append(item);
      return {pin, button, mapUrl:stop.mapUrl, open:button.onclick};
    });

    const walk = window.guideWalk;
    const cityMap = window.drawMoscow?.(chart, route, pairs, walk);
    if (walk) window.showWalk(walk, route, pairs, cityMap, countBars(route.stops.length));
    const season = route.season && window.winterGuide?.mount(route,pairs,walk);
    const points = route.stops.map(s => window.guideLocations?.[s.id]);
    if (points.every(Boolean)) {
      const stops = [...new Set(points.map(([lon,lat]) => lat + ',' + lon))];
      const all = document.createElement('a');
      all.className = 'all-map';
      all.href = 'https://yandex.ru/maps/?rtt=pd&rtext=' + stops.join('~');
      all.target = '_blank';
      all.rel = 'noopener';
      all.textContent = 'Весь маршрут в Яндекс Картах';
      all.onclick = () => window.guideEvent?.('walk_all');
      $('.notes').append(all);
    }

    function selectStop(index) {
      pairs.forEach(({pin, button}, i) => {
        pin.setAttribute('aria-pressed', String(i === index));
        button.classList.toggle('selected', i === index && !button.classList.contains('on-leg'));
      });
      cityMap?.select(index);
      for (const endpoint of document.querySelectorAll('.leg-names button')) {
        endpoint.classList.toggle('selected', endpoint.dataset.stop === route.stops[index].id);
      }
    }

    const gallery = $('.gallery');
    let current = 0, picture = 0;
    function photo(index) {
      const {id, name} = route.stops[current];
      const {photos} = window.guideStories[id];
      picture = (index + photos.length) % photos.length;
      const image = gallery.querySelector('img');
      image.src = photoUrl(id, picture + 1);
      image.alt = photos[picture];
      $('.pager span').textContent = (picture + 1) + ' / ' + photos.length;
      gallery.setAttribute('aria-label', 'Фотографии · ' + name);
    }
    $('.pager button:first-child').onclick = () => photo(picture - 1);
    $('.pager button:last-child').onclick = () => photo(picture + 1);
    bar.onkeydown = event => {
      if (gallery.hidden) return;
      if (event.key === 'ArrowLeft') photo(picture - 1);
      if (event.key === 'ArrowRight') photo(picture + 1);
    };
    let touchStart;
    gallery.ontouchstart = event => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    };
    gallery.ontouchend = event => {
      if (!touchStart) return;
      const dx = event.changedTouches[0].clientX - touchStart.clientX;
      const dy = event.changedTouches[0].clientY - touchStart.clientY;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy))) photo(picture - Math.sign(dx));
      touchStart = null;
    };

    function renderBar(index) {
      current = index;
      selectStop(index);
      const stop = route.stops[index];
      const story = window.guideStories[stop.id];
      $('.step').textContent = route.title + '  /  ' + (index + 1) + ' из ' + pairs.length;
      $('#bar-title').textContent = stop.name;
      $('.here').dataset.stop = stop.id;
      $('.address span').textContent = stop.address;
      $('.stop-note').textContent = stop.note;
      $('.stamp').hidden = !season;
      if (season) season.select(stop);
      $('.story').replaceChildren();
      for (const text of story?.text || []) {
        const p = document.createElement('p');
        p.textContent = text;
        $('.story').append(p);
      }
      if (story?.draft) {
        const draft = document.createElement('small');
        draft.textContent = story.year ? 'По обзору ' + story.year + ' года · Пробный текст' : 'Пробный текст';
        $('.story').append(draft);
      }
      gallery.hidden = !story?.photos?.length;
      if (!gallery.hidden) photo(0);

      const [game, clue] = window.barGames[stop.id] || [];
      $('.game').hidden = !game;
      $('.game p').textContent = game || '';
      const hint = $('.game details');
      hint.open = false;
      hint.hidden = !clue;
      $('.game details span').textContent = clue || '';
      hint.ontoggle = () => {
        if (hint.open && clue) window.guideEvent?.('game_hint', stop.id);
      };

      function link(selector, url, goal, label) {
        const a = $(selector);
        a.hidden = !url;
        if (label) a.textContent = label;
        if (url) a.href = url;
        else a.removeAttribute('href');
        a.onclick = url ? () => window.guideEvent?.(goal, stop.id) : null;
      }
      link('.address', pairs[index].mapUrl, 'map_out');
      const point = window.guideLocations?.[stop.id];
      link('.directions', point && 'https://yandex.ru/maps/?rtext=~' + point[1] + ',' + point[0] + '&rtt=pd', 'map_out');
      const labels = {'t.me':'Telegram бара', 'www.restoclub.ru':'Restoclub', 'www.afisha.ru':'Афиша', 'basmannydvor.ru':'Басманный двор'};
      const isMap = stop.source === stop.mapUrl || stop.source.startsWith('https://yandex.com/maps/');
      link('.source', !isMap && stop.source, 'bar_source', labels[new URL(stop.source).hostname] || 'Сайт бара');
      link('.instagram', stop.instagram && 'https://www.instagram.com/' + stop.instagram + '/', 'bar_instagram');
      link('.review-tg', story?.telegram, 'review_telegram', 'Обзор в Telegram' + (story?.year ? ' · ' + story.year : ''));
      link('.review-ig', story?.instagram, 'review_instagram');
      const next = route.stops[index + 1];
      $('.next').textContent = next ? 'Дальше — ' + next.name : 'Вернуться к маршруту';
      $('.next').insertAdjacentHTML('beforeend', arrow);
      $('.next').onclick = next ? () => openBar(index + 1) : closeBar;
      if (!bar.open) bar.showModal();
      bar.scrollTop = 0;
      $('.close').focus({preventScroll:true});
      window.guideEvent?.('bar_open', stop.id);
    }

    // Кнопка «Дальше» меняет карточку, сохраняя один шаг назад до карты.
    function openBar(i) {
      const fromRoute = !bar.open || (withHistory && history.state?.fromRoute);
      remember(route.id, route.stops[i].id, bar.open, fromRoute);
      renderBar(i);
    }
    function closeBar() {
      if (withHistory && history.state?.fromRoute) history.back();
      else {
        remember(route.id, null, true);
        bar.close();
      }
    }
    $('.close').onclick = closeBar;
    bar.oncancel = e => { e.preventDefault(); closeBar(); };
    bar.onclick = e => {
      if (e.target !== bar) return;
      const rect = bar.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeBar();
    };
    selectStop(0);
    return {renderBar, destroy:() => cityMap?.destroy()};
  }
})();
