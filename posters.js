// Общий алфавит для афиш и их миниатюр. Исходные буквы лежат в .symbols в index.html.
(() => {
  const e = 'M0 0H68V23H29V38H63V60H29V77H69V100H0Z';
  // Ссылка на контур из .symbols, ширина и при необходимости новый контур.
  const letters = {
    А:['a',82], Б:['be',77], В:['b',79], Г:['g',65], Д:['d',91], И:['i',78],
    К:['k',83], Л:['l',82], М:['m',100], Н:['h',74], О:['o',82], П:['p',75],
    Р:['r',77], С:['s',79], Т:['t',77], У:['y',82], Ф:['f',105],
    Х:['x',86], Ц:['ts',85], Ы:['yy',105], Я:['ya',79], ' ':['',41],
    Е:['',69,e],
    Ё:['',69,e + 'M5-26H29V-7H5ZM40-26H64V-7H40Z'],
    Ж:['',123,'M0 0H32L43 36H47V0H75V36H79L90 0H122L102 48 123 100H90L79 62H75V100H47V62H43L32 100H-1L20 48Z'],
    З:['',79,'M1 32Q1-2 39-2Q76-2 76 25Q76 42 60 48Q79 52 79 73Q79 102 39 102Q0 102 0 66H29Q29 81 39 81Q49 81 49 70Q49 59 35 59H26V39H35Q47 39 47 29Q47 19 39 19Q30 19 30 32Z'],
    Й:['i',78,'M7-27H29Q29-19 39-19Q49-19 49-27H71Q71-5 39-5Q7-5 7-27Z'],
    Ч:['',77,'M0 0H29V35Q29 48 39 48L48 47V0H77V100H48V69Q0 79 0 39Z'],
    Ш:['',103,'M0 0H27V75H38V0H65V75H76V0H103V100H0Z'],
    Щ:['',113,'M0 0H27V75H38V0H65V75H76V0H103V75H113V110H88V100H0Z'],
    Ъ:['',92,'M0 0H45V33H54Q92 33 92 66T54 100H16V24H0ZM45 54V79H51Q63 79 63 66T51 54Z'],
    Ь:['',76,'M0 0H29V33H38Q76 33 76 66T38 100H0ZM29 54V79H35Q47 79 47 66T35 54Z'],
    Э:['',80,'M0 36Q1-2 40-2Q80-2 80 50T40 102Q0 102 0 63H29Q30 80 40 80Q49 80 50 60H23V39H50Q49 20 40 20Q31 20 29 36Z'],
    Ю:['',119,'M0 0H28V37H40Q43-2 79-2Q119-2 119 50T79 102Q43 102 40 63H28V100H0ZM79 21Q69 21 69 50T79 79 89 50 79 21Z']
  };
  function line(phrase) {
    let x = 0, svg = '';
    for (const letter of phrase) {
      const [glyph, width, path] = letters[letter];
      if (glyph) svg += `<use href="#${glyph}" x="${x}"/>`;
      if (path) svg += `<path d="${path}" fill-rule="evenodd" transform="translate(${x})"/>`;
      x += width + 7;
    }
    return `<g transform="scale(${540 / (x - 7)} 1)">${svg}</g>`;
  }
  window.lettering = title => {
    title = title.normalize().trim().replace(/\s+/g, ' ');
    const family = title.endsWith(' Family');
    const words = title.replace(/ Family$/, '').toUpperCase().split(' ');
    if (words.length < 2 || ![...words.join('')].every(letter => letters[letter])) return '';
    const cut = Math.ceil(words.length / 2);
    const first = words.slice(0, cut).join(' ');
    const lower = words.slice(cut).join(' ');
    const second = line(lower);
    // Оставляем место для дужки и точек сверху и между строками.
    const top = /[ЁЙ]/.test(first) ? 23 : 0;
    const gap = /[ЁЙ]/.test(lower) ? 35 : 0;
    const tape = `<g transform="translate(303 ${278 + gap}) rotate(-10)">
      <path d="M-25-9 258-6 245 10 267 17 248 30 255 47-29 51-17 31-31 22-9 10Z" fill="var(--sun)"/>
      <text font-size="74" textLength="237" lengthAdjust="spacingAndGlyphs" y="42" font-style="italic" font-weight="900" letter-spacing="-3" stroke="var(--ink)" stroke-width="2">Family</text>
    </g>`;
    return `<svg class="lettering" viewBox="0 ${-top} 600 ${(family ? 346 : 292) + top + gap}" fill="var(--ink)" aria-hidden="true">
      <g transform="translate(41 31) rotate(-5 260 107) skewX(-9)">
        ${line(first)}
        <g stroke="var(--ink)" stroke-linejoin="round">
          <g transform="translate(2 ${123 + gap})" stroke-width="7">${second}</g>
          <g transform="translate(0 ${115 + gap})" fill="var(--paper)" stroke-width="5.5" paint-order="stroke fill">${second}</g>
        </g>
      </g>
      ${family ? tape : ''}
    </svg>`;
  };
})();
