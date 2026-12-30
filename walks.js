// Все расстояния и подсказки для участка относятся к паре соседних баров.
window.guideWalks = {};
const formatDistance = m => m >= 1000 ? (m/1000).toFixed(1).replace('.',',') + ' км' : Math.round(m/10)*10 + ' м';
window.walkTotals = legs => {
  const distance = formatDistance(legs.reduce((sum,l) => sum + l.metres, 0));
  const minutes = legs.reduce((sum,l) => sum + l.minutes, 0);
  const duration = minutes < 60 ? minutes + ' мин' :
    Math.floor(minutes/60) + ' ч' + (minutes%60 ? ' ' + minutes%60 + ' мин' : '');
  return {distance,minutes,duration};
};
window.makeWalk = (paths, legs, streets = [], sights = []) => {
  // Расстояние по ломаной на местном участке WGS 84. Средний темп — 4,5 км/ч.
  const metres = ([x,y], [a,b]) => Math.hypot((x-a)*62750,(y-b)*111340);
  for (const [i,leg] of legs.entries()) {
    leg.path = paths[i];
    let distance = 0;
    const progress = leg.path.map((p,j) => {
      if (j) distance += metres(p,leg.path[j-1]);
      return formatDistance(distance);
    });
    leg.metres = distance;
    leg.crossings = (leg.crossings || []).map(([index,name,kind]) => ({
      point:leg.path[index], name, distance:progress[index], kind,
      type:kind === 'light' ? 'Светофор' : kind === 'under' ? 'Под землёй' : 'Без светофора'
    }));
    leg.minutes = leg.metres ? Math.ceil(leg.metres / 75) : 1;
    leg.short = (leg.metres ? formatDistance(leg.metres) : 'Этажом ниже') + ' · ' + leg.minutes + ' мин';
    if (!leg.metres) continue;
    const point = ([lon,lat]) => lat + ',' + lon;
    leg.href = 'https://yandex.ru/maps/?rtt=pd&rtext=' + point(leg.path[0]) + '~' + point(leg.path.at(-1));
  }
  // Выделяем переход от входа до выхода. Изменения тротуара до него не сдвигают границы.
  const underpasses = [];
  legs.forEach(({path, underpasses:segments = []}, leg) => {
    for (const segment of segments) {
      const [start,end] = segment.map(([x,y]) => path.findIndex(([a,b]) => a === x && b === y));
      if (start >= 0 && end > start) underpasses.push({leg, path:path.slice(start,end+1)});
    }
  });
  return {legs, streets, sights, underpasses, ...window.walkTotals(legs)};
};

if (window.cityPaths) {
  window.guideWalks.craft = window.makeWalk(window.cityPaths.craft, [
    {
      title:'На другую сторону переулка',
      note:'Первые два бара в Малом Гнездниковском переулке вместе с Beermarket составляют легендарный крафтовый треугольник.',
      text:'Из «Друзей» дойди до зебры в Малом Гнездниковском. Перейди переулок и вернись по другой стороне к арке Craft Republic.'
    },
    {
      title:'Под Тверской к Страстному',
      text:'По Малому Гнездниковскому выйди к Тверской. Спустись в подземный переход и выходи к Страстному бульвару. Ищи арку во двор дома 4.',
      underpasses:[[[37.6057572,55.7642853],[37.6063168,55.7648732]]]
    },
    {
      title:'Через Кузнецкий Мост',
      note:'По пути в «Догму» главное не пропасть в переулках Китай-города.',
      text:'Выйди на Козицкий, по Большой Дмитровке иди к Кузнецкому Мосту. Дальше мимо ЦУМа по Пушечной до Лубянки. С Мясницкой сверни в Большой Златоустинский. За Маросейкой иди в Большой Спасоглинищевский, к дому 9/1.'
    },
    {
      title:'От Варварки до Воздвиженки',
      text:'Через Славянскую площадь выйди на Варварку. По Рыбному и Богоявленскому переулкам иди к Никольской. Через арку спустись к площади Революции. С Манежной пройди под Моховой, с Воздвиженки сверни в Староваганьковский переулок. Тебе во двор дома 19.',
      underpasses:[[[37.6117117,55.7522049],[37.6100996,55.7522463]]]
    }
  ]);
  window.guideWalks.irish = window.makeWalk(window.cityPaths.irish, [
    {
      title:'По Варварке и Воздвиженке',
      text:'От Забелина иди через Славянскую площадь к Варварке. По Рыбному и Богоявленскому переулкам выйди к Никольской. Через арку спустись к площади Революции. С Манежной пройди под Моховой и дальше по Воздвиженке. На Арбатской площади спустись в переход к Гоголевскому бульвару. Перейди его на светофоре и иди по Новому Арбату до дома 5.',
      underpasses:[
        [[37.6117117,55.7522049],[37.6100996,55.7522463]],
        [[37.6015713,55.7526784],[37.600903,55.7527447]]
      ]
    },
    {
      title:'Через Кисловские переулки',
      text:'Вернись к светофору у Гоголевского бульвара. Из подземного перехода выйди к Нижнему Кисловскому переулку. Иди по нему и Большому Кисловскому до Большой Никитской. Перейди её, сверни в Газетный переулок и спустись в переход под Тверской. Мимо Камергерского иди до Столешникова и поверни направо.',
      underpasses:[
        [[37.600903,55.7527447],[37.6013533,55.7531948]],
        [[37.6117674,55.7589409],[37.6122608,55.7591139]]
      ]
    },
    {
      title:'Из Столешникова на Трубную',
      text:'Иди по Столешникову, перейди Петровку. Через Петровские Линии выйди на Неглинную и дойди до Трубной площади. Дальше по Трубной улице до дома 14, у Пушкарёва переулка.'
    },
    {
      title:'Через переулки на Сретенку',
      text:'Пройдись по Пушкарёву и Большому Сергиевскому переулкам до Сретенки. Перейди её у Колокольникова переулка и спускайся к Сретенскому бульвару.'
    }
  ]);
}
