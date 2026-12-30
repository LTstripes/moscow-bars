// The same 3 × 3 tile grid as tools/moscow.mjs. The pins stay finger-sized at every zoom.
window.drawMoscow = function (chart, route, pairs, walk) {
  const block = chart.parentElement;
  if (!route.stops.every(stop => window.guideLocations?.[stop.id])) {
    block.hidden = true;
    return;
  }
  const svg = chart.querySelector('.overlay');
  const image = chart.querySelector('.base-map');
  image.addEventListener('error', () => { block.hidden = true; });
  if (image.complete && !image.naturalWidth) {
    block.hidden = true;
    return;
  }
  const plus = block.querySelector('.plus');
  const minus = block.querySelector('.minus');
  const fitButton = block.querySelector('.fit');
  const label = block.querySelector('.preview-stop');
  const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
  function project([lon, lat]) {
    const x = (lon + 180) / 360;
    const y = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2;
    return [(x * 8192 - 4951) * 1024, (y * 8192 - 2559) * 1024];
  }
  const points = route.stops.map(stop => project(window.guideLocations[stop.id]));
  const paths = walk?.legs.map(leg => leg.path.map(project));
  const detail = chart.querySelector('.' + (route.id === 'family' || route.id === 'winter' ? route.id : 'city') + '-detail');
  if (walk) detail.loading = 'eager';
  const decorations = walk && window.walkOverlay(chart, walk, project);
  const bounds = [0, 1].map(axis => {
    const values = points.concat(paths?.flat() || []).map(point => point[axis]);
    return [Math.min(...values), Math.max(...values)];
  });
  const center = bounds.map(([a,b]) => (a+b)/2);
  // Offsets affect only the number badge. The small dot stays at the actual address.
  const offsets = {
    sinitsa:[-24,-15], pestiki:[22,16], dom:[18,-13],
    slezy:[-21,-16], hiroshima:[21,10],
    friends:[24,19], republic:[-24,10], beermarket:[6,-24]
  };
  const winterOffsets = {
    beermood:[27,-6], loracraft:[1,25], elborracho:[-9,-11], koza:[-29,1],
    truby:[-24,-10], stoy:[2,-17], arhiv:[39,-16]
  };
  // Metro station positions in moscow.svg (© OpenStreetMap contributors).
  const metro = [
    [1406,1891,'Китай-город'],[1533,1467,'Чистые пруды'],[2501,1171,'Бауманская'],
    [796,1486,'Пушкинская'],[1079,1333,'Трубная'],[1071,1814,'Театральная'],
    [2006,1827,'Курская'],[1765,1337,'Красные Ворота'],[1351,1174,'Сухаревская'],
    [1273,1716,'Лубянка'],[786,2038,'Арбатская'],[1008,1803,'Охотный Ряд'],
    [1233,1680,'Кузнецкий Мост'],[1929,1081,'Комсомольская'],[2200,867,'Красносельская'],
    [509,1289,'Маяковская'],[1041,1260,'Цветной бульвар'],[712,2314,'Кропоткинская']
  ];
  const size = 3072;
  let w, h, scale, fit, dx, dy, zoom = 1, selected = 0;
  let focus = center.slice(), activeLeg = -1, highlight = null;
  const maxZoom = () => walk ? Math.max(4, 4.5/fit) : 4;
  const pathData = path => 'M' + path.map(p => p.join(' ')).join(' L');
  const screen = ([x,y]) => [x*scale + dx, y*scale + dy];
  function drawLabels(taken, track) {
    const labels = [];
    function room(x, y, width, height, onPath = false) {
      if (x < 5 || y < 5 || x+width > w-5 || y+height > h-5) return false;
      if (taken.some(([a,b,c,d]) => x < c && y < d && x+width > a && y+height > b)) return false;
      if (walk && !onPath && track.some(([a,b]) =>
        a > x-4 && a < x+width+4 && b > y-4 && b < y+height+4)) return false;
      taken.push([x-4,y-6,x+width+4,y+height+6]);
      return true;
    }
    decorations?.draw({screen, room, scale, w, h, activeLeg, highlight});
    const [tx,ty] = screen(project([37.62149,55.75252]));
    if (room(tx-21,ty-52,43,63)) {
      labels.push(`<use href="#tower" transform="translate(${tx} ${ty}) scale(.44)"/>`);
    }
    if (zoom === 1 && !walk) {
      const mx = route.id === 'family' ? 39 : w-40;
      if (room(mx-25,9,52,49)) labels.push(`<use href="#moon" transform="translate(${mx} 37) rotate(10) scale(.5)"/>`);
    }
    for (const station of metro) {
      const [x,y] = screen(station);
      const name = station[2], width = name.length * 6.85 + 8;
      if (x < 10 || y < 10 || x > w-10 || y > h-10) continue;
      const positions = [
        [x-8,y-10,width+20,20,11,4,'start'],
        [x-width-12,y-10,width+20,20,-11,4,'end'],
        [x-9,y-9,width,36,-6,24,'start'],
        [x-width+9,y-9,width,36,6,24,'end'],
        [x-9,y-27,width,36,-6,-13,'start'],
        [x-width+9,y-27,width,36,6,-13,'end']
      ];
      const position = positions.find(rect => room(...rect.slice(0,4)));
      if (!position) continue;
      labels.push(`<g transform="translate(${x} ${y})">
        <circle r="7.3" fill="#ff5b34" stroke-width="1.5"/>
        <path d="M-4 2.5 -2.5 -3 0 1.5 2.5 -3 4 2.5" stroke-width="1.7" stroke="#fff"/>
        <text x="${position[4]}" y="${position[5]}" text-anchor="${position[6]}" font-size="12" font-weight="bold"
          fill="#281f30" paint-order="stroke" stroke="#fff6dd" stroke-width="4">${name}</text></g>`);
      if (taken.length >= points.length + (w < 440 ? 6 : 10)) break;
    }
    svg.querySelector('#stations').innerHTML = labels.join('');
  }
  function draw() {
    if (block.hidden || !w || !h) return;
    scale = fit * zoom;
    focus = focus.map((value,i) => {
      const half = (i ? h : w) / (2*scale);
      return clamp(value, half, size-half);
    });
    [dx,dy] = [w/2-focus[0]*scale, h/2-focus[1]*scale];
    image.style.transform = `translate(${dx}px,${dy}px) scale(${size*scale/w})`;
    if (walk) {
      detail.hidden = scale < .85;
      if (!detail.hidden) detail.style.transform = image.style.transform;
    }
    const dots = points.map(screen);
    const track = paths ? (activeLeg < 0 ? paths.flat() : paths[activeLeg]).map(screen) : dots;
    svg.querySelector('#path').setAttribute('d', track.length ? pathData(track) : '');
    const taken = [], leaders = [];
    dots.forEach(([x,y],i) => {
      const stop = route.stops[i];
      let [ox,oy] = offsets[stop.id] ?? [0,0];
      if (route.id === 'winter' && scale < .32) [ox,oy] = winterOffsets[stop.id] ?? [0,0];
      if (walk && stop.id === 'dom' && scale > .52) [ox,oy] = [-22,17];
      if (stop.id === 'clovelly' && scale < .31) [ox,oy] = [23,12];
      const a = x+ox, b = y+oy;
      const pin = pairs[i].pin;
      pin.style.setProperty('--x', a+'px');
      pin.style.setProperty('--y', b+'px');
      pin.hidden = (activeLeg >= 0 && i !== activeLeg && i !== activeLeg + 1) ||
        a < -24 || a > w+24 || b < -24 || b > h+24;
      if (pin.hidden) return;
      taken.push([a-29,b-29,a+29,b+29]);
      if (ox || oy) leaders.push(`<path d="M${x} ${y}L${a} ${b}"/><circle cx="${x}" cy="${y}" r="3" fill="var(--ink)"/>`);
    });
    svg.querySelector('#leaders').innerHTML = leaders.join('');
    drawLabels(taken, track);
    plus.disabled = zoom >= maxZoom();
    minus.disabled = zoom <= 1;
    const text = zoom > 1 || activeLeg >= 0 ? 'Весь маршрут' : 'К бару №' + (Math.max(selected,0)+1);
    fitButton.lastChild.textContent = text;
    fitButton.setAttribute('aria-label', text);
    chart.classList.toggle('enlarged', zoom > 1);
  }
  function resize() {
    w = chart.clientWidth;
    h = chart.clientHeight;
    if (!w || !h) return;
    const [[x0,x1],[y0,y1]] = bounds;
    fit = Math.max(w/size, h/size, Math.min((w-126)/(x1-x0), (h-128)/(y1-y0), 1.1));
    if (activeLeg >= 0) frameLeg();
    // При повороте телефона прежний центр мог быть сдвинут к краю подложки.
    else if (zoom === 1) focus = center.slice();
    else zoom = Math.min(zoom, maxZoom());
    draw();
  }
  function frameLeg() {
    if (highlight) {
      focus = project(highlight);
      zoom = clamp(2.5/fit,1,maxZoom());
      return;
    }
    const vertices = [...paths[activeLeg], points[activeLeg], points[activeLeg+1]];
    const spans = [0,1].map(k => {
      const values = vertices.map(p => p[k]);
      return [Math.min(...values), Math.max(...values)];
    });
    focus = spans.map(([a,b]) => (a+b)/2);
    const [[x0,x1],[y0,y1]] = spans;
    const target = Math.min((w-118)/(x1-x0), (h-116)/(y1-y0), 3.3);
    zoom = clamp(target/fit,1,maxZoom());
  }
  function overview() {
    if (activeLeg < 0) return;
    activeLeg = -1;
    highlight = null;
    chart.dispatchEvent(new Event('overview'));
  }
  function setZoom(value, target) {
    zoom = clamp(value,1,maxZoom());
    if (zoom === 1) overview();
    if (zoom === 1) focus = center.slice();
    else if (target) focus = target.slice();
    draw();
  }
  plus.onclick = () => {
    setZoom(zoom*1.65, zoom === 1 && activeLeg < 0 && points[selected]);
    window.guideEvent?.('map_zoom');
  };
  minus.onclick = () => setZoom(zoom < 1.66 ? 1 : zoom/1.65);
  fitButton.onclick = () => {
    if (zoom > 1 || activeLeg >= 0) setZoom(1);
    else {
      setZoom(2.5,points[Math.max(selected,0)]);
      window.guideEvent?.('map_zoom');
    }
  };
  const held = new Map();
  chart.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || e.button !== 0) return;
    chart.setPointerCapture(e.pointerId);
    held.set(e.pointerId, [e.clientX, e.clientY]);
  });
  chart.addEventListener('pointermove', e => {
    if (!held.has(e.pointerId)) return;
    const [x,y] = held.get(e.pointerId);
    const other = [...held].find(([key]) => key !== e.pointerId)?.[1];
    held.set(e.pointerId, [e.clientX,e.clientY]);
    if (other) {
      const [a,b] = other;
      const distance = Math.hypot(x-a,y-b);
      if (distance > 5) setZoom(zoom * Math.hypot(e.clientX-a,e.clientY-b) / distance);
    } else if (zoom > 1) {
      focus[0] += (x-e.clientX)/scale;
      focus[1] += (y-e.clientY)/scale;
      draw();
    }
  });
  chart.addEventListener('lostpointercapture', e => held.delete(e.pointerId));
  chart.addEventListener('keydown', e => {
    if (e.key === 'Escape') setZoom(1);
    if (zoom === 1 || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    focus[0] += ((e.key === 'ArrowRight')-(e.key === 'ArrowLeft')) * 48/scale;
    focus[1] += ((e.key === 'ArrowDown')-(e.key === 'ArrowUp')) * 48/scale;
    draw();
  });
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(chart);
  return {
    destroy() { observer.disconnect(); },
    showLeg(index, point) {
      if (block.hidden) return;
      if (index < 0) return setZoom(1);
      activeLeg = index;
      highlight = point;
      frameLeg();
      draw();
    },
    select(i) {
      // Когда читаешь про один из двух баров, оставляем выбранный участок на месте.
      if (activeLeg >= 0 && i !== activeLeg && i !== activeLeg+1) setZoom(1);
      selected = i;
      label.replaceChildren();
      if (zoom === 1) draw();
      if (i < 0) return;
      const stop = route.stops[i];
      const badge = document.createElement('span');
      badge.className = 'num';
      badge.textContent = String(i+1);
      const link = document.createElement('a');
      link.href = pairs[i].mapUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'В картах';
      link.addEventListener('click', () => window.guideEvent?.('map_out', stop.id));
      const level = stop.address.match(/[12]‑й этаж/)?.[0];
      const open = document.createElement('button');
      open.setAttribute('aria-haspopup', 'dialog');
      open.append(badge, stop.name + (level ? ' · ' + level : ''));
      open.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#pointer"/></svg>');
      open.onclick = pairs[i].open;
      label.append(open, link);
      if (zoom > 1 && activeLeg < 0) setZoom(zoom,points[i]);
    }
  };
};
