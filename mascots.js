// Гардероб для одной и той же кружки. Координаты от исходной «Афиши» (520 × 448).
(() => {
  const bird = `
    <g transform="translate(3 -16) rotate(-7 166 30)" stroke-width="5">
      <path d="M150 44 64 23Q50 20 54 33Q56 40 83 47Q58 45 64 56Q71 67 149 66" fill="#568dff"/>
      <path d="m83 47 40 8" fill="none" stroke-width="4"/>
      <path d="m158 50 2 36 11 1m-11-1-5 5m25-41 3 26 10 1m-10-1-4 4" fill="none" stroke-width="6"/>
      <path d="M105 21Q135 24 146-5C156-29 203-28 213 2Q228 56 184 62Q123 68 105 21Z" fill="var(--sun)"/>
      <path d="M135 11Q146 5 148-7Q153-30 187-22Q220-17 216 22Q205 30 196 31L188 53L176 26Q153 26 135 11Z" fill="var(--ink)"/>
      <path d="M146 6Q148-14 169-18Q211-27 214 11L185 15Z" fill="#568dff"/>
      <path d="M153 6Q156-4 165-5M172-6h2" stroke-width="4" fill="none" stroke="var(--paper)"/>
      <path d="M158 11C165-2 184 3 191 1Q209-11 214 10Q219 23 198 24Q159 26 158 11Z" stroke="none"/>
      <ellipse cx="198" cy="8" rx="7.5" ry="10.5" fill="var(--ink)" stroke="none"/>
      <circle cx="201" cy="5" r="2.8" stroke="none"/>
      <ellipse cx="175" cy="13" rx="9" ry="5" fill="#ff91b9" stroke="none"/>
      <path d="m214 11 21-4-12 11 6 8-17-3Z" fill="#ff7736" stroke-width="4"/>
      <path d="m214 15 8 3" stroke-width="3"/>
      <path d="M157 31Q153 50 128 45C106 41 91 23 91 13Q106 19 122 13Q162 1 157 31Z" fill="#568dff"/>
      <path d="M104 24Q118 32 128 24M122 37q11 4 16-2" fill="none" stroke-width="4"/>
      <path d="M134 9Q115 4 111-8Q126-6 130-15Q154-24 161 3" fill="#568dff"/>
    </g>
    <path d="M248-19l15-11M251-8l19-2M250 4l12 5" stroke-width="5"/>`;

  const cap = `
    <g transform="rotate(9 255 45)">
      <path d="M222-37C218-42 219-51 232-51Q249-51 248-38Z" fill="var(--sun)"/>
      <path d="M145 57Q142-37 233-41C288-46 333-14 330 43Q253 19 145 57Z" fill="var(--hot)"/>
      <path d="M178 46Q167-1 225-40Q181-29 175 5Z" stroke="none" fill="#b13222"/>
      <path d="M225-39Q188-16 203 43M233-39Q184-35 182 11" fill="none" stroke-width="4"/>
      <path d="M162 19Q162 1 176-10M163 30v1" stroke="var(--paper)" fill="none" stroke-width="7"/>
      <circle cx="195" cy="-5" r="4" fill="var(--ink)" stroke="none"/>
      <circle cx="227" cy="-13" r="4" fill="var(--ink)" stroke="none"/>
      <path d="M144 47Q207 20 301 26L328 38Q204 36 143 61Z" fill="var(--hot)" stroke-width="4"/>
      <path d="M203 43C261 14 347 3 393 19Q422 30 398 45Q386 56 277 44Q225 39 203 43Z" fill="var(--sun)"/>
      <path d="M219 40C268 27 360 20 396 32Q412 37 392 47Q374 55 284 46Q228 40 219 40Z" fill="var(--ink)" stroke-width="4"/>
      <path d="M333 21q41-3 55 3" fill="none" stroke-width="5" stroke="var(--paper)"/>
      <g transform="translate(267 -5) rotate(-13)">
        <path d="M-28 3Q-25-22 3-22Q28-22 28 3Q29 21 0 23Q-29 22-28 3Z" stroke-width="4"/>
        <path d="M-18-3Q-15 16 0 18Q16 18 18-4L3-12Z" stroke-width="3.4" fill="var(--sun)"/>
        <path d="M-15 6 0 12 15 6M-18-4 0 4 18-5M-11-8 0-2 11-9M-1-10l3-6" stroke-width="3.4" fill="none"/>
      </g>
    </g>`;

  const shades = `
    <g transform="rotate(-4 290 148)">
      <path d="M236 105Q245 91 263 98M310 97Q321 92 332 103" stroke-width="7" fill="none"/>
      <path d="M165 126Q198 118 230 133M287 137q9-9 18 0" fill="none" stroke-width="11"/>
      <path d="M216 121Q239 115 264 120Q282 125 299 121Q334 117 365 123V134L357 140Q349 176 327 176Q303 179 299 147Q294 136 287 145Q278 178 255 178Q228 179 224 140L216 135Z" fill="var(--ink)" stroke-width="5"/>
      <path d="M227 128h4M350 129h4" stroke="var(--paper)" stroke-width="4"/>
      <path d="M239 153 255 130m-8 34 23-31m43 19 14-21m-5 30 17-25" stroke-width="5" stroke="var(--paper)" fill="none"/>
    </g>`;

  const hat = `
    <g transform="translate(229 39) rotate(-12)">
      <path d="M-81 0-101-103Q-2-124 101-103L80 0Z" fill="#18b16e"/>
      <path d="M-90-95Q-86-57-75-26L-63-28L-74-101Z" stroke="none" fill="#078457"/>
      <ellipse rx="101" ry="12" cy="-104" stroke-width="5" fill="#59cf73"/>
      <path d="M-87-80l8 30m3 11 1 3" stroke="var(--paper)" stroke-width="8" fill="none"/>
      <path d="M-88-33Q0-45 88-33L80 1H-81Z" fill="var(--ink)"/>
      <path d="M-82-8Q-109-11-135-2Q-141 29-73 25Q46 15 101 35Q139 39 142 9Q92-11 44-10Z" fill="#18b16e"/>
      <path d="M-113 3Q-83 7-61 2M-49 1h2" stroke-width="5" stroke="var(--paper)" fill="none"/>
      <g transform="translate(24 -19) rotate(4)" stroke-width="5">
        <rect x="-32" y="-23" width="64" height="45" rx="7" fill="var(--sun)"/>
        <rect x="-18" y="-10" width="36" height="20" rx="2" fill="var(--ink)"/>
        <path d="M23 0H5" stroke="var(--sun)" stroke-width="6"/>
      </g>
      <g transform="translate(-38 -48) rotate(-20)" stroke-width="4">
        <path d="M0-3Q6 10-4 25" fill="none" stroke-width="7"/>
        <path d="M0-3C-36-25-9-46 0-32C10-46 37-24 0-3C23-29 46-1 29 5C38 21 9 31 0-3C-6 31-38 21-29 5C-46-1-23-29 0-3Z" fill="#b4e84c"/>
      </g>
    </g>`;

  const tie = `
    <g transform="translate(259 282) rotate(9)">
      <path d="M0-6C-48-44-68-39-62-9C-71 29-67 46 0 10C59 49 66 38 61 3C67-40 57-41 0-6Z" fill="#18b16e"/>
      <path d="M-55 9Q-36 10-12 4L-27 16-51 26Q-58 27-55 9ZM19 8Q50 17 54 10Q63 44 19 8Z" stroke="none" fill="#067849"/>
      <path d="m-39-9 19 8-14 7m71-13-19 7 14 9" fill="none" stroke-width="4"/>
      <path d="M-52-8q-1-14 8-10M43-16q8-4 8 3" fill="none" stroke-width="5" stroke="var(--paper)"/>
      <rect x="-16" y="-17" width="32" height="36" rx="12" fill="#59cf73" stroke-width="5"/>
    </g>`;

  const winterHat = `
    <g transform="rotate(8 250 34)">
      <path d="M121 70C109-44 212-77 268-83Q328-87 344 41L172 54Q162 13 139 72Z" fill="#ff3443"/>
      <path d="M148 45Q173-8 217-26Q187 7 196 26L157 38Z" fill="#b71e44" stroke="none"/>
      <path d="M125 43Q127 24 138 8M145-3Q169-34 212-49" fill="none" stroke="var(--paper)" stroke-width="7"/>
      <path d="M145 57Q159 23 188 2M160 35Q163 13 181-4M306-11Q320-4 327 16" fill="none" stroke-width="4.5"/>
      <path d="M110 44Q123 29 137 43Q160 40 163 60Q178 71 165 90Q161 108 141 106Q127 120 112 104Q93 103 93 88Q74 71 95 59Q94 43 110 44Z"/>
      <path d="M102 74Q100 62 113 63Q111 52 125 55M133 96Q147 100 148 89" fill="none" stroke-width="4"/>
      <path d="M168 26Q168 6 191 6Q202-10 224-6Q237-13 252-6Q277-14 291-4Q319-10 328 4Q353 1 353 22Q369 30 360 53Q357 69 340 66Q325 78 308 62Q291 67 280 57Q261 63 250 54Q229 68 217 58Q192 77 181 66Q158 73 155 55Q146 35 168 26Z"/>
      <path d="M176 38Q174 19 193 23Q203 6 222 13M243 39Q255 48 267 41M314 49Q329 57 332 44" stroke-width="4" fill="none"/>
      <g stroke-width="4.5">
        <path d="M286 22Q280 3 263 9Q271-5 252-14Q273-12 276-27Q298-9 286 22Z" fill="#14b97b"/>
        <path d="M288 20Q316 13 324-1Q312-3 316-19Q297-16 297-28Q280-10 288 20Z" fill="#14b97b"/>
        <path d="M290 14 303-6M284 15 273-4" fill="none" stroke-width="3.5"/>
        <circle cx="278" cy="17" r="10" fill="#ff3443"/>
        <circle cx="296" cy="15" r="10" fill="#ff3443"/>
        <circle cx="289" cy="30" r="10" fill="#ff3443"/>
      </g>
    </g>`;

  const scarf = `
    <path d="M175 257C109 233 75 315 16 273L-3 307C62 353 118 285 179 293Z" fill="#13b386"/>
    <path d="M30 286 17 314M42 289 31 319M118 271 130 294" fill="none" stroke="var(--paper)" stroke-width="8"/>
    <path d="M13 276 5 267M8 284-4 277M3 292-9 287M-2 300-15 296" fill="none" stroke-width="5"/>
    <path d="M163 245Q242 277 337 264Q354 266 348 284L344 299Q344 311 329 311Q252 321 163 290Q150 284 151 265Q150 249 163 245Z" fill="#13b386"/>
    <path d="M209 266 201 296M223 269 215 299M284 275 281 307M298 275 295 307" stroke="var(--paper)" stroke-width="8"/>
    <path d="M172 269Q240 306 333 298" fill="none" stroke="#006b66" stroke-width="4.5"/>
    <path d="M171 243Q199 244 194 271L190 291Q185 310 160 297Q138 293 143 268Q146 236 171 243Z" fill="#13b386"/>
    <path d="M156 265q0-13 13-11" fill="none" stroke-width="5" stroke="var(--paper)"/>`;

  const snow = `
    <g stroke-width="5" fill="none">
      <path d="M439-32V28M413-17l52 30M413 13l52-30M430-25l9 8 9-8M430 21l9-8 9 8M424-19l2 10-10 3M454-19l-2 10 10 3M424 15l2-10-10-3M454 15l-2-10 10-3"/>
      <path d="M19 156v38M3 166l32 19M3 185l32-19"/>
      <circle cx="21" cy="29" r="6" fill="var(--paper)"/>
      <circle cx="485" cy="206" r="6" fill="var(--paper)"/>
    </g>`;

  const eyes = `
        <ellipse cx="265" cy="149" rx="23" ry="35"/>
        <ellipse cx="309" cy="147" rx="22" ry="34"/>
        <path d="M236 111Q245 95 263 101M307 99Q321 96 329 108" stroke-width="8" fill="none"/>
        <g stroke="none" fill="var(--ink)">
          <ellipse cx="275" cy="153" rx="11" ry="21"/>
          <ellipse cx="318" cy="151" rx="10.5" ry="20"/>
          <circle cx="275" cy="145" r="4" fill="var(--paper)"/>
          <circle cx="317" cy="143" r="4" fill="var(--paper)"/>
        </g>`;

  const bubbles = `
      <circle cx="202" cy="19" r="10" stroke-width="5"/>
      <circle cx="166" cy="29" r="5" stroke-width="4"/>
      <circle cx="316" cy="11" r="6" stroke-width="4"/>`;

  const outfits = new Map([
    ['family', {
      fit: 'translate(26 49) scale(.896)',
      lines: 'M39 96l22 10M55 77l16 12M389 65l27-23M396 79l34-12',
      spark: '106 98',
      glint: '341 -15',
      accessories: bird,
      bubbles: '<circle cx="286" cy="4" r="6" stroke-width="4"/>'
    }],
    ['craft', {
      fit: 'translate(35 60) scale(.87)',
      lines: 'M58 95l24 11M87 73l14 20M414 39l20-20M421 62l29-9',
      spark: '110 24',
      glint: '331 -32',
      eyes: shades,
      accessories: cap,
      bubbles: '<circle cx="166" cy="29" r="5" stroke-width="4"/>'
    }],
    ['irish', {
      fit: 'translate(50 84) scale(.81)',
      lines: 'M45 103l26 8M59 72l17 21M389 66l27-23M396 80l35-12',
      spark: '73 11',
      glint: '392 -50',
      accessories: hat + tie,
      bubbles: '<circle cx="316" cy="11" r="6" stroke-width="4"/>'
    }],
    ['winter', {
      fit: 'translate(46 82) scale(.82)',
      lines: 'M42 87l23 9M57 58l18 19M395 52l21-20M405 70l28-8',
      spark: '68 -39',
      speed: 'M-12 252 23 250M-5 237 25 240',
      glint: '397 -33',
      accessories: winterHat + scarf + snow,
      bubbles: '<circle cx="371" cy="13" r="7" stroke-width="4"/>'
    }]
  ]);

  // Несколько кружек на одной странице не должны делить узоры, блики и кеды.
  let sequence = 0;
  window.mugArt = routeId => {
    const id = 'mug-' + (++sequence) + '-';
    const outfit = outfits.get(routeId);
    return `
    <svg class="art" viewBox="0 0 520 448" aria-hidden="true">
      <defs>
        <pattern id="${id}dots" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="3" cy="3" r="2" fill="var(--ink)"/>
        </pattern>
        <path id="${id}shine" d="M0-30Q3-3 21 0Q3 3 0 30Q-3 3-21 0Q-3-3 0-30Z"/>
        <path id="${id}shoe" d="M0 0Q19 8 45-6L65 6Q112 1 119 30L120 47Q117 56 90 57H-3Q-13 30 0 0Z"/>
        <g id="${id}boot" stroke-width="5">
          <use href="#${id}shoe" fill="var(--hot)"/>
          <path d="M-4 38Q97 44 119 30L120 47Q117 56 90 57H-3Z" fill="var(--paper)"/>
          <path d="M78 38Q77 12 103 12Q117 14 119 30Q109 35 78 38Z" fill="var(--paper)"/>
          <path d="m55 15 12-10m-2 17 11-11M43 9l6-7" stroke="var(--paper)" stroke-width="6"/>
          <path d="M5 47H90M7 3Q26 11 44-3M0 31Q1 17 12 12" fill="none" stroke-width="3"/>
          <circle cx="25" cy="22" r="9" fill="var(--paper)" stroke-width="3"/>
        </g>
      </defs>
      <g transform="${outfit?.fit || ''}">
        <ellipse cx="262" cy="412" rx="126" ry="9" fill="var(--ink)" transform="rotate(-2 262 412)"/>
        <ellipse cx="262" cy="423" rx="95" ry="6" fill="url(#${id}dots)"/>
        <g stroke="var(--ink)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="var(--paper)">
          <path d="M120 352Q84 345 70 357Q67 341 51 346Q44 326 27 336Q6 344 23 358Q6 371 23 380Q38 389 47 375Q55 387 72 375Q87 380 120 352Z" stroke-width="4"/>
          <path d="M43 361Q37 356 31 360M60 365Q75 367 84 359${outfit?.speed || 'M22 301 47 298M28 317 66 310'}${outfit?.lines || 'M66 102l38 13M90 79l23 18M389 66l27-23M396 80l35-12'}" fill="none" stroke-width="5"/>
          <g fill="var(--ink)" stroke="none">
            <use href="#${id}shine" transform="translate(64 156) rotate(-12) scale(.85)"/>
            <use href="#${id}shine" transform="translate(${outfit?.spark || '146 55'}) rotate(12) scale(.85)"/>
            <use href="#${id}shine" transform="translate(456 293) rotate(6) scale(.9)"/>
            <use href="#${id}shine" transform="translate(${outfit ? '88 186' : '94 186'}) scale(.38)"/>
            <use href="#${id}shine" transform="translate(${outfit ? '373 -2' : '368 44'}) scale(.35)"/>
          </g>
          <g stroke-width="4" fill="var(--sun)">
            <use href="#${id}shine" transform="translate(472 248) rotate(-8) scale(.68)"/>
            <use href="#${id}shine" transform="translate(${outfit?.glint || '351 76'}) rotate(10) scale(.66)"/>
          </g>
          <path d="M223 268Q226 344 153 342M286 272Q290 374 358 339M335 194Q456 252 437 168" fill="none" stroke-width="24"/>
          <path d="m176 326 3 32-48 1-1-33Z M319 335l36-18 15 31-36 18Z"/>
          <path d="m162 326 1 30m-10-30 1 30M332 330l15 29m-7-34 15 29" fill="none" stroke="var(--hot)" stroke-width="5"/>
          <use href="#${id}boot" transform="translate(116 320) rotate(47) scale(.91)"/>
          <use href="#${id}boot" transform="translate(321 338) rotate(-29 18 11) scale(1.09 1.13)"/>
          <g transform="rotate(9 265 167)">
            <path fill="var(--sun)" fill-rule="evenodd" d="M186 137Q98 119 105 200Q108 264 194 253ZM176 167Q131 154 132 194Q132 229 182 226Z"/>
            <path d="M115 201Q116 232 154 240" stroke="var(--paper)" fill="none" stroke-width="7"/>
            <path d="M170 110H360L349 274Q304 311 183 284Z"/>
            <path d="M170 113Q233 96 359 113L349 259Q293 293 182 268Z" fill="var(--sun)"/>
            <path d="M184 145Q200 154 219 151L229 274Q222 278 190 266Z" fill="url(#${id}dots)" stroke="none"/>
            <path d="M186 155 191 225M194 244v6M344 145l-3 36" stroke="var(--paper)" fill="none" stroke-width="10"/>
            <path d="M195 139Q213 140 222 147Q244 129 263 140Q284 150 303 139Q318 160 342 147L358 150V111L185 115Z" stroke="none" fill="var(--hot)"/>
            <path d="M170 140Q145 146 142 121Q139 99 163 91Q150 59 185 53Q210 12 254 39Q280 14 309 38Q345 29 357 68Q386 72 379 103Q402 139 363 146Q344 148 333 131Q304 147 289 124Q261 133 247 116Q235 143 212 133L214 170Q213 189 198 188Q185 188 185 173L182 134Z"/>
            <path d="M167 104Q169 83 186 85Q177 65 203 65Q211 43 231 53M280 57Q297 45 308 61M345 95Q353 82 362 97" stroke-width="4" fill="none"/>
            <path d="M202 116Q225 126 244 103Q265 119 288 110Q309 128 327 111Q343 138 370 124Q363 139 346 131L333 123Q307 141 290 116Q260 125 245 108Q222 137 202 122Z" fill="url(#${id}dots)" stroke="none"/>
            ${outfit?.bubbles || bubbles}
            <g transform="rotate(-10 285 156)" stroke-width="5">
              ${outfit?.eyes || eyes}
              <path d="M234 190Q260 206 320 187Q314 248 274 243Q248 241 234 190Z" fill="var(--ink)"/>
              <path d="M234 190Q260 206 320 187L315 202Q270 220 241 207Z" stroke-width="3"/>
              <path d="M258 230Q262 218 277 223Q293 211 303 226Q283 256 258 230Z" fill="var(--hot)" stroke-width="3"/>
              <path d="M224 195Q224 184 243 182M312 182Q325 179 329 193" fill="none"/>
              <path d="M268 180Q271 166 288 167Q310 168 303 181Q298 191 278 187" fill="var(--sun)"/>
            </g>
            <path d="M210 196l-4 10m15-10-4 9M334 190l-4 9m13-8-4 8" stroke="var(--hot)" stroke-width="4"/>
          </g>
          ${outfit?.accessories || ''}
          <path d="M204 223Q105 191 87 255" fill="none" stroke-width="24"/>
          <g transform="rotate(20 81 265)">
            <rect x="58" y="233" width="51" height="19" rx="9"/>
            <path d="M63 250Q44 251 41 273Q39 294 59 292Q65 311 83 300Q105 306 112 287Q128 275 104 251Z"/>
            <path d="M106 253Q82 242 72 265Q67 278 85 277L94 270Q97 288 112 287M61 290v-11M83 299l-1-9" stroke-width="4.5" fill="none"/>
          </g>
          <g transform="rotate(12 438 148)">
            <path d="M413 174Q387 158 401 132Q407 121 410 111Q404 78 417 78Q440 76 439 117Q481 99 479 125Q488 132 480 144Q484 154 475 161Q477 179 451 181Z"/>
            <path d="M479 125Q448 120 450 133Q450 143 479 144M475 161Q450 159 452 149Q452 145 459 143M442 119Q456 135 430 143Q416 145 417 135M430 143Q443 148 435 162" stroke-width="4.5" fill="none"/>
            <rect x="405" y="174" width="56" height="19" rx="9"/>
            <path d="M456 92l10-17m0 26 17-9" fill="none" stroke-width="5"/>
          </g>
        </g>
      </g>
    </svg>`;
  };
})();
