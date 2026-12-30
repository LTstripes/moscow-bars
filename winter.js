// Для каждой пары остановок линия лежит в winter-paths.js.
if (window.winterPaths) {
  window.guideWalks.winter = window.makeWalk(window.winterPaths, [
    {
      title:'Через Садовое к Чистым прудам',
      text:'От Бауманской иди по Аптекарскому переулку, через Большой Демидовский выйди на Денисовский, дальше по Гороховскому до Старой Басманной. Под Садовым пройди к Покровке и сверни к Чистопрудному бульвару.',
      underpasses:[[[37.6563947,55.7643547],[37.6555433,55.7639795]]]
    },
    {
      title:'По Покровке к Армянскому',
      text:'Вернись на Покровку и иди в сторону центра мимо Потаповского и Девяткина переулков. Сверни направо в Армянский. Через арку справа зайди во двор.'
    },
    {
      title:'Через Сретенку на Трубную',
      text:'По Армянскому и Кривоколенному переулкам выйди к Мясницкой. Перейди её и по Милютинскому иди к Сретенскому бульвару. На Сретенке сверни в Пушкарёв, затем в Большой Головин переулок. Перейди Трубную и пройди под аркой дома 15.'
    },
    {
      title:'По Рождественке к Лубянке',
      text:'Спускайся по Трубной к бульвару и иди дальше по Рождественке. На Пушечной сверни налево к Лубянской площади. Перейди Мясницкую и по Лубянскому проезду дойди до ворот дома 5. За ними во дворе ищи арку.'
    },
    {
      title:'Через «Зарядье» и два моста',
      text:'Из двора выйди на Лубянский проезд, перейди его по зебре и иди к Ильинским Воротам. По Старой площади дойди до Варварки. Через «Зарядье» спустись к Большому Москворецкому мосту. За рекой поверни к Чугунному мосту. Сразу за каналом начинается Пятницкая.'
    },
    {
      title:'Вдоль Водоотводного канала',
      text:'Иди по Кадашёвской набережной мимо Лаврушинского переулка до Большой Полянки. Сверни от воды к Якиманскому проезду. Дальше через Малую Якиманку и Полянский переулок к Бродникову переулку.'
    },
    {
      title:'С Полянки на Садовое',
      text:'По Малой Полянке и 2-му Полянскому переулку выйди на Большую Полянку. У 1-го Казачьего переулка перейди улицу по светофору. Иди до Серпуховской площади. Мимо Большой Ордынки и Пятницкой пройди к дому 30 на Валовой.'
    },
    {
      title:'Через Монетчиковские переулки',
      text:'Иди дальше по Валовой, затем налево в 3-й Монетчиковский переулок. У 2-го Новокузнецкого перейди на другую сторону и поверни направо. Тебе во двор дома 14, к строению 1.'
    },
  ]);
}

// Даты акции и личные отметки хранятся отдельно от данных для навигации.
window.winterGuide = (() => {
  const $ = selector => document.querySelector(selector);
  const day = iso => new Date(iso).toLocaleDateString('ru-RU', {timeZone:'UTC', day:'numeric', month:'long'});
  const today = () => new Date(Date.now() + 3 * 3600000).toISOString().slice(0,10); // Москва
  const memory = new Map();

  function calendar(season) {
    const {deadline, giftsFrom, giftsThrough} = season;
    const now = today();
    const year = giftsThrough.slice(0,4);
    const until = 'До ' + day(deadline);
    const archive = now > giftsThrough;
    const gifts = now >= giftsFrom;
    const badge = archive ? 'Зима ' + year : gifts ? 'За подарками' : until;
    const visitBy = until + ' ' + year + ' года';
    const collect = 'с ' + Number(giftsFrom.slice(-2)) + ' по ' + day(giftsThrough);
    const text = visitBy + (gifts ? ' нужно было' : ' нужно') + ' обойти все 9 баров. ' +
      (gifts ? 'Если успел, ' : 'Тогда ') + collect + ' в каждом из них можно ' +
      (archive ? 'было ' : gifts ? '' : 'будет ') + 'получить по подарку.';
    return {year, badge, archive, visitBy, collect, text};
  }

  function ticket(link,season) {
    const sticker = document.createElement('span');
    sticker.className = 'winter-badge';
    sticker.textContent = calendar(season).badge;
    link.append(sticker);
  }

  function decorate(season) {
    const dates = calendar(season);
    const lights = ['#ff4552','#ffda35','#fff6dd','#22bb87','#ff91b9'];
    const strand = Array.from({length:10},(_,i) => {
      const x = 10 + i * 35;
      const y = 28 - .0009*(x - 170)**2;
      return `<g transform="translate(${x} ${y}) rotate(${(170-x)*.13})"><path d="M0 0v6"/>
        <path d="M-4 5h8v4q9 7-4 16Q-13 16-4 9Z" fill="${lights[i%5]}"/>
        <path d="m-3 13 1-2" stroke="white" stroke-linecap="round"/></g>`;
    }).join('');
    $('.hero').insertAdjacentHTML('afterbegin',
      `<svg class="garland" aria-hidden="true" viewBox="0 0 335 60" fill="none" stroke="currentColor" stroke-width="2.8">
        <path d="M-12-2Q170 57 348 0"/>${strand}</svg>`);
    const gift = `<svg viewBox="0 0 48 49" aria-hidden="true" fill="var(--pink)" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round">
      <path d="M23 16C-3 17 8-9 19 7ZM24 16C28-7 51 12 34 15Z" fill="var(--sun)"/>
      <path d="M7 19h34v26H7zM3 16h42v10H3z"/><path d="M20 16h8v29h-8z" fill="var(--sun)"/></svg>`;
    // В описании и в сообщении друзьям используем одни и те же условия.
    const rules = dates.text.replace(dates.visitBy, '<b>$&</b>').replace(dates.collect, '<b>$&</b>');
    $('.description').insertAdjacentHTML('afterbegin',
      `<span class="winter-dates">${gift}<span>${dates.archive ? '<strong>Архив</strong> ' : ''}${rules}</span></span> `);
  }

  // Первая прогулка заканчивается у «Козы». Пятый переход нужен лишь для непрерывного пути.
  function evenings(route,walk) {
    const cut = route.stops.findIndex(s => s.id === route.season.breakAfter) + 1;
    return [[0,cut],[cut,route.stops.length]].map(([start,end],i) => {
      const {distance,duration} = window.walkTotals(walk.legs.slice(start,end-1));
      return {start,end,title:'Вечер ' + (i+1), line:distance + ' · ' + duration};
    });
  }

  function addEvenings(route,walk,pairs) {
    const days = evenings(route,walk);
    for (const {start,end,title,line} of days) {
      const head = document.createElement('div');
      head.className = 'evening';
      const points = route.stops.slice(start,end).map(s => window.guideLocations?.[s.id]);
      head.innerHTML = `<b>${title}</b><span>${line}</span>`;
      if (points.every(Boolean)) {
        const link = document.createElement('a');
        link.target = '_blank';
        link.rel = 'noopener';
        link.href = 'https://yandex.ru/maps/?rtt=pd&rtext=' + points.map(([lon,lat]) => lat+','+lon).join('~');
        link.textContent = 'В Картах';
        link.setAttribute('aria-label',title + ' в Яндекс Картах');
        link.onclick = () => window.guideEvent?.('walk_evening',route.stops[start].id);
        head.append(link);
      }
      pairs[start].button.before(head);
    }
    const gap = document.createElement('span');
    gap.className = 'between-days';
    gap.textContent = 'Если идёте за один раз';
    pairs[days[0].end-1].button.after(gap);
  }

  function share(route,walk) {
    const dates = calendar(route.season);
    const lines = [dates.archive ? 'Архив · ' + dates.year : dates.text];
    if (walk) for (const {start,end,title,line} of evenings(route,walk)) {
      lines.push(title + ' · бары ' + (start+1) + '–' + end + ' · ' + line);
    }
    return [...lines, ''];
  }

  // В хранилище попадают только вручную отмеченные ID. В сообщение и Метрику они не уходят.
  function mount(route,pairs,walk) {
    const {season,stops} = route;
    decorate(season);
    if (walk) addEvenings(route,walk,pairs);
    const key = 'guide:marks:' + season.id;
    if (!memory.has(key)) {
      const state = {marked:new Set(), temporary:false};
      try {
        const saved = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(saved)) for (const id of season.sheet) if (saved.includes(id)) state.marked.add(id);
      } catch { state.temporary = true; }
      memory.set(key,state);
    }
    const state = memory.get(key);
    const {marked} = state;
    const sheet = document.createElement('details');
    sheet.className = 'winter-sheet';
    sheet.innerHTML = `<summary>Мои отметки <b aria-live="polite"></b></summary>
      <p>Нажми на бар, где уже побывал. Ещё одно нажатие снимет отметку. Ячейки идут как на афише.</p>
      <div class="stamp-grid"></div><small></small>`;
    $('.stops').before(sheet);
    const cells = new Map();
    let active;
    const stamp = $('.stamp');
    const caption = sheet.querySelector('small');
    function paint() {
      sheet.querySelector('summary b').textContent = marked.size + ' из ' + stops.length;
      caption.textContent = (state.temporary ? 'Отметки до перезагрузки страницы.' : 'Отметки хранятся в этом браузере.') +
        ' Как получить подарки, уточни в баре.';
      for (const [i,stop] of stops.entries()) {
        const done = marked.has(stop.id);
        cells.get(stop.id).setAttribute('aria-pressed', String(done));
        pairs[i].button.classList.toggle('visited',done);
      }
      if (!active) return;
      const done = marked.has(active.id);
      stamp.textContent = !done ? 'Отметить посещение' :
        state.temporary ? 'Отмечено до перезагрузки' : 'Здесь уже были';
      stamp.setAttribute('aria-pressed',String(done));
      stamp.title = done ? 'Снять личную отметку' : 'Добавить личную отметку';
    }
    function toggle(id) {
      if (marked.has(id)) marked.delete(id);
      else marked.add(id);
      try {
        if (marked.size) localStorage.setItem(key, JSON.stringify([...marked]));
        else localStorage.removeItem(key);
        state.temporary = false;
      } catch { state.temporary = true; }
      paint();
    }
    for (const id of season.sheet) {
      const button = document.createElement('button');
      const {name,compactName} = stops.find(s => s.id === id);
      button.textContent = compactName;
      button.setAttribute('aria-label', name);
      button.onclick = () => toggle(id);
      cells.set(id,button);
      sheet.querySelector('.stamp-grid').append(button);
    }
    stamp.onclick = () => toggle(active.id);
    paint();
    return {select(stop) {active=stop; paint();}};
  }
  return {ticket,mount,share};
})();
