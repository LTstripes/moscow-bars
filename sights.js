// Миниатюры для карты и карточек. На карте рисуем контуры толще окон и декора.
(() => {
  const spark = (x, y, size = 1) => `
    <path d="M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9Z" transform="translate(${x} ${y}) scale(${size})"
      stroke-width="2.4" fill="var(--sun)"/>`;

  const palace = `
    <path d="M11 48 17 32 47 26 84 32 90 48" fill="#346c7c"/>
    <path d="M20 40Q19 34 24 34Q29 34 28 40ZM72 40Q71 34 76 34Q81 34 80 40Z" stroke-width="2"/>
    <path d="M11 46H89V84H11Z" fill="#57caca"/>
    <path d="M14 51V81M29 51V81M71 51V81M86 51V81M14 64H86" fill="none" stroke="var(--paper)" stroke-width="4"/>
    <path d="M18 52Q22 48 26 52M74 52Q78 48 82 52" fill="none" stroke-width="2.3" stroke="var(--paper)"/>
    <path d="M22 56v3m56-3v3M22 71v4m56-4v4" stroke-width="5"/>
    <path d="M8 49Q15 41 25 45Q30 48 35 43M65 43Q70 48 75 45Q85 41 92 49" fill="none" stroke-width="7"/>
    <path d="M8 49Q15 41 25 45Q30 48 35 43M65 43Q70 48 75 45Q85 41 92 49" fill="none" stroke-width="3.5" stroke="var(--paper)"/>
    <path d="M31 43V31Q37 29 40 24Q50 12 60 24Q63 29 69 31V43L66 84H34Z" fill="#57caca"/>
    <path d="M29 32Q36 33 40 26Q50 13 60 26Q64 33 71 32M30 43Q50 39 70 43M34 62H66" fill="none"/>
    <path d="M37 35Q40 36 44 31Q50 25 56 31Q60 36 63 35M38 47V78M62 47V78M36 66H64" fill="none" stroke="var(--paper)" stroke-width="4"/>
    <circle cx="50" cy="32" r="4.5" fill="var(--sun)" stroke-width="2.4"/>
    <path d="M44 58V52Q50 42 56 52V58Z" fill="var(--paper)" stroke-width="2.6"/>
    <path d="M50 50v7" stroke-width="2"/>
    <path d="M44 82V76Q50 66 56 76V82Z" fill="var(--ink)"/>
    <path d="M7 85H93M31 90H69" stroke-width="4.5"/>
    ${spark(15, 20, .92)}
    <path d="M73 21l5-8M81 24l9-4" stroke-width="3"/>`;

  const gate = `
    <path d="M21 4V18M17 8H25" stroke-width="2.8"/>
    <path d="M12 35 21 14 30 35" fill="#407889"/>
    <path d="M10 34H32V58H10Z" fill="#ffbe43"/>
    <path d="M15 55V45Q15 39 21 39Q27 39 27 45V55Z" fill="var(--paper)" stroke-width="2.5"/>
    <path d="M21 40v2m-4 8q2-1 2-5a2 2 0 0 1 4 0q0 4 2 5Z" fill="var(--ink)" stroke-width="1.8"/>
    <path d="M8 57H34V88H8Z" fill="#ffbe43"/>
    <path d="M8 34H34M5 56H36M6 63H33"/>
    <path d="M15 88V76Q21 66 27 76V88Z" fill="var(--ink)" stroke-width="2.5"/>
    <path d="M62 14V29M57 19H67" stroke-width="2.7"/>
    <path d="M56 36V30Q62 20 68 30V36Z" fill="#ffbe43"/>
    <path d="M35 51Q39 34 62 34Q85 34 89 51Z" fill="#407889"/>
    <path d="M44 46q3-5 10-6" stroke="var(--paper)" stroke-width="3" fill="none"/>
    <path d="M36 51H88V87Q62 93 36 87Z" fill="#ffbe43"/>
    <path d="M33 51H91" stroke-width="4"/>
    <path d="M41 57V85M55 57V86M69 57V86M83 57V85" stroke="var(--paper)" stroke-width="4.5"/>
    <path d="M48 61v5M62 61v5M76 61v5" stroke-width="4"/>
    <path d="M36 69Q62 73 88 69" stroke-width="2.4" fill="none"/>
    <path d="M46 84V79Q48 74 50 79V84ZM60 85V80Q62 75 64 80V85ZM74 84V79Q76 74 78 79V84Z" fill="var(--ink)" stroke-width="2.4"/>
    <path d="M5 89H36Q62 94 94 88" stroke-width="4"/>
    ${spark(86, 18, .87)}
    <path d="M35 17l6 6M36 29l9-1" stroke-width="3"/>`;

  const bridge = `
    <path d="M7 92H93M13 97h12m16 0h14m17 0h12" stroke-width="3.4"/>
    <path d="M12 66V36H44V66" fill="var(--hot)"/>
    <path d="M19 58V48Q19 41 28 41Q37 41 37 48V58Z" fill="#8fc7ff" stroke-width="2.8"/>
    <path d="M23 50l5-5" stroke="var(--paper)" stroke-width="3"/>
    <path d="M8 36V30Q27 24 47 30V36Z" fill="var(--sun)"/>
    <path d="M64 24Q62 20 58 20Q54 22 50 19Q41 21 38 16Q30 19 28 13Q27 5 36 7Q43 0 50 8Q60 4 62 10Q73 11 64 24Z" stroke-width="3"/>
    <path d="M61 46 55 30H73L68 46Z" fill="var(--hot)"/>
    <path d="M54 30H74" stroke-width="5"/>
    <path d="M40 45H73V72H40Z" fill="#5b87dc"/>
    <path d="M45 45V66M56 45V66" stroke-width="3"/>
    <path d="M9 66H75V75H9Z" fill="var(--sun)"/>
    <circle cx="25" cy="79" r="11" fill="var(--hot)"/>
    <circle cx="49" cy="79" r="11" fill="var(--hot)"/>
    <path d="M25 79H49" stroke-width="6"/>
    <path d="M25 79H49" stroke-width="2.5" stroke="var(--paper)"/>
    <circle cx="73" cy="59" r="15" fill="#5b87dc"/>
    <circle cx="73" cy="59" r="8.5" fill="var(--sun)" stroke-width="3"/>
    <path d="M70 57l2-2" stroke="var(--paper)" stroke-width="3"/>
    <path d="M63 74H85L95 88H58Z" fill="var(--hot)"/>
    <path d="M70 79l-1 6m9-6 2 6" stroke-width="2.8"/>
    <path d="M6 48H2M7 55H3M8 61H2" stroke-width="2.8"/>
    ${spark(86, 25, .8)}
    <path d="M17 19l-4-8M10 24l-6-3" stroke-width="3"/>`;

  const cathedral = `
    <path d="M51 4V19M46 9H56M17 28V39M13 32H21M83 28V39M79 32H87" stroke-width="2.8"/>
    <path d="M9 53Q4 44 17 37Q30 44 25 53M75 53Q70 44 83 37Q96 44 91 53" fill="var(--sun)"/>
    <path d="M9 53H25V84H9ZM75 53H91V84H75Z" fill="#52c7b1"/>
    <path d="M7 53H27M73 53H93M17 60v4M83 60v4" stroke-width="3.5"/>
    <path d="M29 47H71V87H29Z" fill="#52c7b1"/>
    <path d="M27 44Q27 28 44 22Q45 15 51 15Q57 15 58 22Q73 28 73 44Z" fill="var(--sun)"/>
    <path d="M33 38Q35 31 44 28M39 39l3-5" fill="none" stroke="var(--paper)" stroke-width="3.5"/>
    <path d="M23 45H77M37 51v4M63 51v4" stroke-width="3.5"/>
    <path d="M6 69H94V87H6Z" fill="#52c7b1"/>
    <path d="M15 76v5M85 76v5" stroke-width="4.5"/>
    <path d="M25 68H75V87H25Z" fill="#277974" stroke-width="3"/>
    <path d="M30 70V86M41 70V86M59 70V86M70 70V86" stroke-width="5" stroke="var(--paper)"/>
    <path d="M20 69 50 55 80 69Z" fill="var(--paper)"/>
    <path d="M45 65 50 62 55 65" stroke-width="2" fill="var(--ink)"/>
    <path d="M5 88H95M20 93H80" stroke-width="4"/>
    ${spark(14, 14, .75)}
    ${spark(88, 13, .8)}`;

  const drawings = new Map([['palace', palace], ['gate', gate], ['bridge', bridge], ['cathedral', cathedral]]);
  window.sightArt = id => drawings.has(id) ? `<svg class="sight-art" viewBox="0 0 100 100" aria-hidden="true"
    stroke="var(--ink)" stroke-width="3.6" fill="var(--paper)" stroke-linejoin="round" stroke-linecap="round">
    ${drawings.get(id)}
  </svg>` : '';
})();
