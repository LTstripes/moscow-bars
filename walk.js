// Координаты остаются географическими, на свободное место сдвигается только рисунок.
window.walkOverlay = (chart, walk, project) => {
  const marks = chart.querySelector('#walk-marks');
  const signs = walk.sights.map(sight => {
    const button = document.createElement('button');
    button.className = 'sight-pin';
    button.innerHTML = window.sightArt(sight.id);
    button.setAttribute('aria-label', sight.name);
    button.onclick = () => chart.dispatchEvent(new CustomEvent('sight', {detail:sight}));
    chart.append(button);
    return {sight, button, anchor:project(sight.point)};
  });
  const crossings = walk.legs.map(leg => leg.crossings.map(c => ({...c, anchor:project(c.point)})));
  const tunnels = walk.underpasses.map(({leg,path}) => ({leg, path:path.map(project)}));
  const streets = walk.streets.map(([leg,index,name,angle]) => ({
    leg, name, angle, anchor:project(walk.legs[leg].path[index])
  }));

  function draw({screen, room, scale, w, h, activeLeg, highlight}) {
    const paths = [];
    for (const tunnel of tunnels) {
      if (activeLeg >= 0 && activeLeg !== tunnel.leg) continue;
      const line = tunnel.path.map(screen).map(p => p.join(',')).join(' ');
      paths.push(`<polyline points="${line}" stroke="#4d42a0" stroke-width="9"/>
        <polyline points="${line}" stroke="white" stroke-dasharray="2 6" stroke-width="3"/>`);
    }
    const selected = crossings[activeLeg]?.find(c => c.point === highlight);
    if (selected) {
      const title = selected.name + ' · ' + selected.distance;
      const width = Math.min(w-18, title.length*7.3+22);
      room((w-width)/2,10,width,30,true);
      paths.push(`<g transform="translate(${w/2} 25)">
        <rect x="${-width/2}" y="-15" width="${width}" height="30" rx="15" fill="var(--paper)" stroke-width="2"/>
        <text text-anchor="middle" y="4.5" font-size="13" font-weight="bold" stroke="none" fill="var(--ink)">${title}</text></g>`);
    }
    const size = w > 460 ? 58 : 44;
    for (const {sight,button,anchor} of signs) {
      const [x,y] = screen(anchor);
      button.hidden = true;
      if ((activeLeg >= 0 && activeLeg !== sight.leg) || x < 0 || x > w || y < 0 || y > h) continue;
      const offset = size * 1.06;
      const left = [[-.75,-1],[-1,-.55],[0,-1.2],[-1.3,0],[-.6,-1.64],[-1.5,-1.05],[-1.6,-.35],[0,-1.75]];
      const right = [[.9,.8],[.4,1.1],[1.24,0],[1,-.55],[1.46,1],[1.54,.45],[1.86,.98],[1.25,1.25]];
      const options = ['gate','cathedral'].includes(sight.id) ? [...left,...right] : [...right,...left];
      for (const [ox,oy] of options) {
        const a = x+offset*ox, b = y+offset*oy;
        if (!room(a-size/2,b-size/2,size,size)) continue;
        paths.push(`<path d="M${x} ${y}L${a} ${b}" stroke-width="1.7"/>
          <circle cx="${x}" cy="${y}" r="3.2" fill="var(--paper)" stroke-width="2"/>`);
        button.style.cssText = `width:${size}px;left:${a}px;top:${b}px`;
        button.hidden = false;
        break;
      }
    }
    if (scale > .52 || activeLeg > 0) {
      crossings.forEach((list,i) => {
        if (activeLeg >= 0 && i !== activeLeg) return;
        for (const {anchor,kind} of list) {
          const [x,y] = screen(anchor);
          if (!room(x-6,y-6,12,12,true) && anchor !== selected?.anchor) continue;
          const fill = kind === 'light' ? '#96edb3' : kind === 'under' ? '#aba2ff' : 'white';
          paths.push(`<circle cx="${x}" cy="${y}" r="5" fill="${fill}" stroke-width="2.5"/>`);
        }
      });
    }
    if (scale > .55) {
      for (const {leg,anchor,name,angle} of streets) {
        if (activeLeg >= 0 && leg !== activeLeg) continue;
        const [x,y] = screen(anchor);
        const rad = angle * Math.PI / 180;
        const width = name.length * 7, height = 14;
        const dx = (width * Math.cos(rad) + Math.abs(height * Math.sin(rad)))/2;
        const dy = (height * Math.cos(rad) + Math.abs(width * Math.sin(rad)))/2;
        for (const shift of [-19,19]) {
          const a = x - shift * Math.sin(rad), b = y + shift * Math.cos(rad);
          if (!room(a-dx,b-dy,dx*2,dy*2,true)) continue;
          paths.push(`<text transform="translate(${a} ${b}) rotate(${angle})" y="4" text-anchor="middle"
            font-size="12" font-weight="bold" fill="#553238" paint-order="stroke" stroke="var(--paper)" stroke-width="4">${name}</text>`);
          break;
        }
      }
    }
    if (highlight) {
      const [x,y] = screen(project(highlight));
      paths.push(`<circle cx="${x}" cy="${y}" r="15" stroke="white" stroke-width="8"/>
        <circle cx="${x}" cy="${y}" r="15" stroke="#cc224c" stroke-width="4"/>`);
    }
    marks.innerHTML = paths.join('');
  }
  return {draw};
};

window.showWalk = (walk, route, pairs, map, barCount) => {
  const $ = selector => document.querySelector(selector);
  const chart = $('.chart');
  const tabs = $('.walk-tabs');
  const info = $('.walk-info');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#pointer"/></svg>';
  const shoe = `<svg viewBox="0 0 40 29" aria-hidden="true" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
    <path d="M3 4 13 2Q15 9 24 13L34 15Q39 16 38 24H2Z" fill="var(--hot)"/>
    <path d="M2 20H38V26H2ZM28 20Q29 11 37 17L38 20" fill="var(--paper)"/>
    <path d="m13 12 4-4m1 7 4-4" stroke="white"/><circle cx="8" cy="10" r="1.7" fill="white"/></svg>`;
  const stairs = `<svg viewBox="0 0 34 26" aria-hidden="true" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linejoin="round">
    <path d="M1 3H9V10H17V17H25V24H33M16 2l13 10V4M29 12H20"/></svg>`;
  const {legs, sights, distance, duration} = walk;
  const summary = document.createElement('span');
  summary.className = 'totals';
  summary.innerHTML = `${shoe} ${barCount} <b>✷</b> ${distance} <b>✷</b> ≈ ${duration} пешком`;
  $('.route-intro').append(summary);
  const legend = $('.legend');
  legend.classList.add('walk-key');
  $('.scenic').hidden = !sights.length;
  const note = document.createElement('p');
  note.className = 'walk-note';
  note.textContent = 'Время без посиделок и ожидания на светофорах.';
  $('.stops').after(note);

  const toBar = i => route.stops[i+1].id;
  function tab(label, title, index) {
    const button = document.createElement('button');
    button.textContent = label;
    button.title = title;
    button.setAttribute('aria-label', title);
    button.onclick = () => show(index);
    tabs.append(button);
  }
  tabs.hidden = false;
  tab('Весь путь','Все участки',-1);
  for (const [i,leg] of legs.entries()) {
    const name = route.stops[i].name + ' — ' + route.stops[i+1].name;
    tab((i+1)+'–'+(i+2), name, i);
    const link = document.createElement('button');
    link.className = 'leg';
    link.setAttribute('aria-label', name + ', ' + leg.short + '. Посмотреть путь');
    link.innerHTML = `${leg.metres ? shoe : stairs}<span>${leg.short}</span> ${arrow}`;
    link.onclick = () => show(i, null, true);
    pairs[i].button.after(link);
  }
  const links = document.querySelectorAll('.leg');

  function updateSelection(index) {
    [...tabs.children].forEach((btn,i) => btn.setAttribute('aria-pressed', String(index === i-1)));
    links.forEach((link,i) => link.setAttribute('aria-pressed', String(index === i)));
    const indoors = legs[index]?.metres === 0;
    legend.innerHTML = indoors ? 'Один адрес, два этажа' : '<span>Пешком</span>';
    legend.classList.toggle('indoors', indoors);
    if (legs[index]?.crossings.length) {
      legend.innerHTML += '<span class="cross">Без светофора</span><span class="cross light">Светофор</span>';
    }
    if (walk.underpasses.some(t => index < 0 || t.leg === index)) legend.innerHTML += '<span class="cross under">Под землёй</span>';
    info.hidden = index < 0;
    $('.preview-stop').hidden = index >= 0;
    const names = $('.leg-names');
    names.replaceChildren();
    names.hidden = index < 0;
    pairs.forEach(({button,pin},i) => {
      const onLeg = index >= 0 && (i === index || i === index + 1);
      button.classList.toggle('on-leg',onLeg);
      button.classList.toggle('selected',index < 0 && pin.getAttribute('aria-pressed') === 'true');
      if (!onLeg) return;
      const endpoint = document.createElement('button');
      endpoint.setAttribute('aria-haspopup','dialog');
      endpoint.dataset.stop = route.stops[i].id;
      endpoint.classList.toggle('selected', pin.getAttribute('aria-pressed') === 'true');
      endpoint.append(button.querySelector('.num').cloneNode(true), route.stops[i].compactName);
      endpoint.onclick = pairs[i].open;
      if (names.childElementCount) names.insertAdjacentHTML('beforeend', arrow);
      names.append(endpoint);
    });
  }
  function bringIntoView() {
    if (map && !$('.map-block').hidden) {
      tabs.scrollIntoView({block:'start'});
      return;
    }
    info.scrollIntoView({block:'nearest'});
  }
  function show(index, sight, scroll) {
    updateSelection(index);
    map?.showLeg(index, sight?.point);
    if (index < 0) return;
    const leg = legs[index];
    info.replaceChildren();
    const head = document.createElement('div');
    head.className = 'walk-head';
    head.innerHTML = `<strong>${sight?.name || leg.title}</strong><button aria-label="Ко всему маршруту">×</button>`;
    head.querySelector('button').onclick = () => show(-1);
    info.append(head);
    const text = document.createElement('p');
    text.textContent = sight?.text || leg.text;
    const summary = document.createElement('p');
    summary.className = 'walk-destination';
    summary.textContent = route.stops[index+1].name + ' · ' + leg.short;
    if (sight) {
      summary.textContent = 'Участок ' + (index+1) + '–' + (index+2) + ' · ' + leg.short;
      window.guideEvent?.('walk_sight', toBar(index), sight.id);
    } else window.guideEvent?.('walk_leg', toBar(index));
    info.append(summary);
    if (!sight && leg.note) {
      const note = document.createElement('p');
      note.className = 'leg-note';
      note.textContent = leg.note;
      info.append(note);
    }
    info.append(text);
    if (leg.crossings.length && !sight) {
      const list = document.createElement('details');
      list.innerHTML = '<summary>Переходы по пути · ' + leg.crossings.length + '</summary>';
      const tip = document.createElement('small');
      tip.textContent = 'Расстояние от начала участка.';
      if (!$('.map-block').hidden) tip.textContent += ' Нажми, чтобы увидеть переход на карте.';
      list.append(tip);
      for (const {point,name,kind,distance,type} of leg.crossings) {
        const item = document.createElement('button');
        item.innerHTML = `<span>${name}<small class="cross ${kind || ''}">${type}</small></span><b>${distance}</b>`;
        item.onclick = () => {
          map?.showLeg(index,point);
          summary.textContent = name + ' · ' + type.toLowerCase() + ' · ' + distance + ' от начала участка';
          list.open = false;
          bringIntoView();
          window.guideEvent?.('walk_crossing',toBar(index));
        };
        list.append(item);
      }
      info.append(list);
    }
    if (sight) {
      const back = document.createElement('button');
      back.className = 'show-leg';
      back.textContent = 'Как пройти этот участок';
      back.onclick = () => show(index);
      info.append(back);
    } else if (leg.href) {
      const link = document.createElement('a');
      link.className = 'walk-go';
      link.textContent = 'Проложить в Яндекс Картах';
      link.href = leg.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.onclick = () => window.guideEvent?.('walk_navigate',toBar(index));
      info.append(link);
    }
    if (scroll) bringIntoView();
  }
  for (const sight of sights) {
    const button = document.createElement('button');
    button.innerHTML = `${window.sightArt(sight.id)}<span>${sight.name}</span>${arrow}`;
    button.onclick = () => show(sight.leg, sight, true);
    $('.scenic-list').append(button);
  }
  chart.addEventListener('sight', e => show(e.detail.leg, e.detail, true));
  chart.addEventListener('overview', () => updateSelection(-1));
  // Даже при недоступной подложке сохраняем описания пути и ссылки в навигатор.
  const fallback = () => { if ($('.map-block').hidden) $('.notes').prepend(info); };
  fallback();
  $('.base-map').addEventListener('error', fallback);
  updateSelection(-1);
};
