/* ============================================================================
   ПУТЬ ВОИНА · ПРОТОТИП v5 (УТВЕРЖДЁННЫЙ ПК + МОБИЛЬНЫЙ PWA 390px)
   Locked PC system: «Путь воина», 7 bespoke contextual scenes, frosted readable
   surfaces & inputs (B), rotating 10-kanji ring (C) without inline red kanji,
   calm buttons, centered modals, soft mist transitions, right-side live ribbons.
   Mobile 390px: Bottom 4+Menu nav, stopwatch mini-player, bottom-sheet modals,
   2 art modes («Дышащий фон» vs «Витрина-шапка»).
   ============================================================================ */

(function () {
  'use strict';

  const SECTIONS = [
    { id: 'path',       num: '01', label: 'Путь',           shortLabel: 'Путь',      kanji: '道', bg: './assets/scene-path.jpg',     bgPos: '76% center', mobBgPos: '86% bottom', mobBannerPos: '86% 24%', mobileMain: true,  eyebrow: 'Главная сцена' },
    { id: 'challenges', num: '02', label: 'Испытания',      shortLabel: 'Испытания', kanji: '決', bg: './assets/scene-duel.jpg',     bgPos: '78% center', mobBgPos: '88% bottom', mobBannerPos: '90% 34%', mobileMain: true,  eyebrow: 'Поединки и Миссии' },
    { id: 'rings',      num: '03', label: 'Пять колец',     shortLabel: 'Кольца',    kanji: '五', bg: './assets/scene-rings.jpg',    bgPos: '70% center', mobBgPos: '82% 72%',    mobBannerPos: '84% 38%', mobileMain: true,  eyebrow: 'Профиль воина' },
    { id: 'todos',      num: '04', label: 'Список дел',     shortLabel: 'Дела',      kanji: '事', bg: './assets/scene-todos.jpg',    bgPos: '64% center', mobBgPos: '86% bottom', mobBannerPos: '88% 45%', mobileMain: true,  eyebrow: 'Автономные дела' },
    { id: 'scroll',     num: '05', label: 'Свиток записей', shortLabel: 'Свиток',    kanji: '記', bg: './assets/scene-scroll.jpg',   bgPos: '64% center', mobBgPos: '84% bottom', mobBannerPos: '86% 48%', mobileMain: false, eyebrow: 'Хроника пути' },
    { id: 'teahouse',   num: '06', label: 'Чайная',         shortLabel: 'Чайная',    kanji: '茶', bg: './assets/scene-teahouse.jpg', bgPos: '66% center', mobBgPos: '86% bottom', mobBannerPos: '90% 62%', mobileMain: false, eyebrow: 'Личные награды' },
    { id: 'settings',   num: '07', label: 'Настройки',      shortLabel: 'Настройки', kanji: '調', bg: './assets/scene-settings.jpg', bgPos: '66% center', mobBgPos: '86% bottom', mobBannerPos: '88% 46%', mobileMain: false, eyebrow: 'Служебный раздел', isFooter: true }
  ];

  const RANKS = [
    { minH: 0,    name: 'Путник' },
    { minH: 5,    name: 'Ученик' },
    { minH: 20,   name: 'Странник' },
    { minH: 50,   name: 'Мечник' },
    { minH: 120,  name: 'Искатель Пути' },
    { minH: 250,  name: 'Закалённый' },
    { minH: 500,  name: 'Мастер' },
    { minH: 1000, name: 'Наставник' },
    { minH: 2500, name: 'Святой меча' },
    { minH: 5000, name: 'Непобедимый под небесами' }
  ];

  const MASTERY_TIERS = [
    { minH: 0,    name: 'Начало',      kanji: '初' },
    { minH: 5,    name: 'У врат',      kanji: '門' },
    { minH: 20,   name: 'Подмастерье', kanji: '修' },
    { minH: 60,   name: 'Умелец',      kanji: '練' },
    { minH: 150,  name: 'Знаток',      kanji: '熟' },
    { minH: 400,  name: 'Мастер',      kanji: '達' },
    { minH: 1000, name: 'Предел',      kanji: '極' }
  ];

  const ELEMENTS = [
    { id: 'earth', name: 'Земля',   kanji: '地', color: 'var(--el-earth)', desc: 'Опора, ремесло и фундамент' },
    { id: 'water', name: 'Вода',    kanji: '水', color: 'var(--el-water)', desc: 'Гибкость ума, языки и чтение' },
    { id: 'fire',  name: 'Огонь',   kanji: '火', color: 'var(--el-fire)',  desc: 'Тело, воля и напор' },
    { id: 'wind',  name: 'Ветер',   kanji: '風', color: 'var(--el-wind)',  desc: 'Искусство, музыка и ритм' },
    { id: 'void',  name: 'Пустота', kanji: '空', color: 'var(--el-void)',  desc: 'Тишина, фокус и созерцание' }
  ];

  const ICONIC_ACHIEVEMENTS = [
    { id: 'first',   title: 'Первый шаг',        kanji: '歩', art: null,                               desc: 'Зафиксировать первую Практику',     reward: '+50 Мон',  unlocked: true,  quote: '«Дорога в тысячу ли начинается с одного шага.»' },
    { id: 'rings',   title: 'Пять Колец',        kanji: '五', art: null,                               desc: '≥ 10 ч в каждой из 5 Стихий',      reward: '+250 Мон', unlocked: true,  quote: '«Земля, Вода, Огонь, Ветер и Пустота — едины.»' },
    { id: 'rice',    title: 'Рисовое поле',      kanji: '田', art: './assets/medallion-rice-ink.png',  desc: '≥ 25 из 30 дней в Летописи пути',  reward: '+200 Мон', unlocked: true,  quote: '«Постоянство тише грома, но сильнее бури.»' },
    { id: 'focus',   title: 'Глубокий фокус',    kanji: '静', art: './assets/medallion-focus-ink.png', desc: 'Секундомер непрерывно ≥ 2 ч',      reward: '+150 Мон', unlocked: true,  quote: '«Два часа одного дыхания стоят недели суеты.»' },
    { id: 'boulder', title: 'Расколотый камень', kanji: '岩', art: './assets/duel-boulder-ink.png',    desc: 'Победа в Поединке от 5 этапов',    reward: '+150 Мон', unlocked: true,  quote: '«Нет камня твёрже собранного намерения.»' },
    { id: 'revenge', title: 'Откровение пути',   kanji: '秘', art: null,                               desc: 'Скрытая веха пути',                reward: '??? Мон',  unlocked: false, quote: '«Откроется само в нужный день пути.»' },
    { id: 'balance', title: 'Откровение пути',   kanji: '秘', art: null,                               desc: 'Скрытая веха пути',                reward: '??? Мон',  unlocked: false, quote: '«Откроется само в нужный день пути.»' },
    { id: 'wisdom',  title: 'Откровение пути',   kanji: '秘', art: null,                               desc: 'Скрытая веха пути',                reward: '??? Мон',  unlocked: false, quote: '«Откроется само в нужный день пути.»' }
  ];

  const TIERED_SERIES = [
    { id: 'blade',   title: 'Время клинка',    kanji: '剣', tier: 'II', cur: 180.5, target: 250, unit: 'ч',   nextReward: '+200 Мон' },
    { id: 'depth',   title: 'Глубина Ремесла', kanji: '練', tier: 'II', cur: 68.3,  target: 150, unit: 'ч',   nextReward: '+200 Мон' },
    { id: 'ink',     title: 'След туши',       kanji: '墨', tier: 'II', cur: 84,    target: 100, unit: 'дн',  nextReward: '+200 Мон' },
    { id: 'breath',  title: 'Ровное дыхание',  kanji: '息', tier: 'II', cur: 6,     target: 12,  unit: 'нед', nextReward: '+200 Мон' },
    { id: 'duty',    title: 'Исполненный долг',kanji: '完', tier: 'I',  cur: 19,    target: 25,  unit: '',    nextReward: '+100 Мон' },
    { id: 'duelist', title: 'Клинок в деле',   kanji: '勝', tier: 'I',  cur: 4,     target: 5,   unit: '',    nextReward: '+100 Мон' }
  ];

  const ICONS = {
    play:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M7 5.5l12 6.5-12 6.5V5.5z"/></svg>`,
    pause:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>`,
    stop:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12"/></svg>`,
    reset:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.5M4 4v4.5h4.5"/></svg>`,
    plus:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
    close:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    check:    `<svg class="ico" viewBox="0 0 24 24" style="width:12px;height:12px;stroke-width:2.6"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    sword:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M19 5L8 16M14 5h5v5M6 14l4 4M5 19l2-2"/></svg>`,
    edit:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M4 20h4l10.5-10.5-4-4L4 16v4zM13.5 6.5l4 4"/></svg>`,
    trash:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>`,
    tune:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4"/></svg>`,
    settings: `<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1-2 3.4-.1-.1a1.6 1.6 0 0 0-1.9-.3 1.6 1.6 0 0 0-1 1.5V22h-4v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.9.3l-.1.1-2-3.4.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H2v-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1 2-3.4.1.1a1.6 1.6 0 0 0 1.9.3 1.6 1.6 0 0 0 1-1.5V2h4v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.9-.3l.1-.1 2 3.4-.1.1a1.6 1.6 0 0 0-.3 1.8 1.6 1.6 0 0 0 1.5 1H22v4h-.2a1.6 1.6 0 0 0-1.4 1z"/></svg>`,
    arrow:    `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    google:   `<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 12h8.5"/></svg>`
  };

  function generateChronicleDays(count) {
    const days = [];
    const basePattern = [0,1,2,3,1,0,2, 1,2,4,2,1,0,1, 0,1,1,3,2,1,0, 2,3,4,2,3,1,2, 1,0,2,3,4,2,1];
    const baseDate = new Date(2026, 10, 28);
    for (let i = 0; i < count; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() - (count - 1 - i));
      const lvl = basePattern[(i * 3 + Math.floor(i / 7)) % basePattern.length];
      const minsMap = [0, 22, 46, 84, 148];
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      days.push({
        iso,
        dateLabel: d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
        level: lvl,
        minutes: lvl === 0 ? 0 : minsMap[lvl] + ((i * 7) % 14),
        duelWin: i === count - 4 || i === count - 27 || i === count - 63 || i === count - 110
      });
    }
    return days;
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STATE = {
    viewport: (window.innerWidth <= 768) ? 'mobile' : 'desktop', // Auto-adapt on real phone vs desktop; still toggleable in bench.
    mobArt: 'banner',     // Default approved: 'banner' (Витрина-шапка) | 'backdrop' (Дышащий фон)
    showMobMiniPlayer: true, // Toggleable in mobile Settings
    section: 'path',
    mode: 'normal',       // 'normal' | 'onboarding' | 'empty' | 'auth' | 'uikit'
    onboardingStep: 'guide',
    authView: 'login',
    offline: false,
    fxOn: !prefersReduced,
    motion: prefersReduced ? 'calm' : 'full',
    pureInk: false,
    showQuotes: true,
    trayOpen: false,
    moreSheetOpen: false,
    mobQuickOpen: false,
    mobMiniExpanded: false,
    scrollMobileFiltersOpen: false,
    customBgUrl: null,
    backupDaysAgo: 34,

    ringsTab: 'crafts',
    radarPeriod: 'all',
    activeDuelId: 1,
    todoFilter: 'all',
    todoTag: 'all',
    todoExpandForm: false,
    scrollType: 'all',
    scrollElement: 'all',
    scrollSearch: '',
    scrollDateFilter: null,
    editingElementId: null,
    flipped: new Set(),
    modal: null,

    mon: 1240,
    duelRecord: { wins: 4, losses: 1, retreats: 1 },

    crafts: [
      { id: 'c1', elementId: 'earth', name: 'Программирование',       hours: { all: 68.3, m30: 21.5, d7: 6.5 }, archived: false },
      { id: 'c2', elementId: 'earth', name: 'Системный дизайн',       hours: { all: 11.2, m30: 4.0,  d7: 1.5 }, archived: false },
      { id: 'c3', elementId: 'water', name: 'Английский и чтение',     hours: { all: 34.2, m30: 11.0, d7: 3.2 }, archived: false },
      { id: 'c4', elementId: 'fire',  name: 'Силовые и бег',           hours: { all: 41.7, m30: 13.5, d7: 4.0 }, archived: false },
      { id: 'c5', elementId: 'wind',  name: 'Гитара',                  hours: { all: 22.2, m30: 7.4,  d7: 2.3 }, archived: false },
      { id: 'c6', elementId: 'void',  name: 'Медитация и каллиграфия', hours: { all: 14.1, m30: 5.1,  d7: 1.5 }, archived: false },
      { id: 'c7', elementId: 'wind',  name: 'Скетчинг тушью',          hours: { all: 8.5,  m30: 0,    d7: 0   }, archived: true }
    ],

    sw: {
      craftId: 'c1',
      running: false,
      paused: true,
      seconds: 1642,
      finishMode: false,
      trimMinutes: 27,
      note: '',
      shortWarning: false
    },

    duels: [
      {
        id: 1,
        title: 'Собрать и выпустить MVP «Пути воина»',
        craftId: 'c1',
        monReward: 300,
        deadline: '15 дек',
        overdue: false,
        won: false,
        stages: [
          { id: 101, text: 'Утвердить визуальную систему и UI-кит', done: true },
          { id: 102, text: 'Спроектировать схему БД и защиту таймера', done: true },
          { id: 103, text: 'Реализовать Ремёсла, Испытания и Летопись', done: true },
          { id: 104, text: 'Провести живой тест в режиме PWA', done: false }
        ]
      },
      {
        id: 2,
        title: 'Разучить акустическую аранжировку',
        craftId: 'c5',
        monReward: 150,
        deadline: '22 дек',
        overdue: false,
        won: false,
        stages: [
          { id: 201, text: 'Разобрать вступление в медленном темпе', done: true },
          { id: 202, text: 'Связать переходы под метроном', done: false },
          { id: 203, text: 'Записать чистое исполнение с 1-го дубля', done: false }
        ]
      }
    ],

    archivedDuels: [
      { id: 90, title: 'Пробежать 10 км быстрее 50 минут', craftId: 'c4', outcome: 'Поражение', monReward: 300, date: '4 ноя' },
      { id: 91, title: 'Прочитать «Книгу Пяти Колец» с конспектом', craftId: 'c3', outcome: 'Победа', monReward: 150, date: '18 окт' }
    ],

    missions: [
      { id: 1, rhythm: 'daily',  title: 'Утренняя тишина и дыхание — 15 мин',     kind: 'Часовая · 15 мин', craftId: 'c6', progressText: '10 / 15 мин', pct: 67, done: false },
      { id: 2, rhythm: 'weekly', title: 'Практика на гитаре — 5 часов за неделю', kind: 'Часовая · до вс',  craftId: 'c5', progressText: '3 ч 20 м / 5 ч', pct: 67, done: false },
      { id: 3, rhythm: 'once',   title: 'Составить план тренировок на декабрь',   kind: 'Ручная отметка',   craftId: 'c4', progressText: 'Готово к оттиску', pct: 100, done: false }
    ],

    todos: [
      { id: 1, text: 'Подготовить иконку PWA 512×512',               important: true,  due: 'Сегодня', tag: 'Релиз',  craftId: 'c1', duelStageId: 104, linkLabel: 'Этап Поединка', done: false },
      { id: 2, text: 'Купить комплект струн 10–46',                  important: false, due: 'Сегодня', tag: 'Музыка', craftId: 'c5', duelStageId: null, linkLabel: 'Ремесло: Гитара', done: false },
      { id: 3, text: 'Записаться к стоматологу на следующей неделе', important: true,  due: '',        tag: 'Быт',    craftId: null, duelStageId: null, linkLabel: null, done: false },
      { id: 4, text: 'Забрать посылку из пункта выдачи',             important: false, due: 'Вчера',   tag: 'Быт',    craftId: null, duelStageId: null, linkLabel: null, done: true }
    ],

    journal: [
      { id: 1, dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: '1 ч 15 м', type: 'practice',  elementId: 'earth', craftId: 'c1', minutes: 75, title: 'Программирование · 1 ч 15 м',          meta: 'Секундомер · +75 Мон', note: 'Контраст белого тумана и чёрной туши отлично держит фокус.' },
      { id: 2, dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: '1 ч 15 м', type: 'note',      elementId: null,    craftId: null, minutes: 0,  title: 'Заметка пути',                          meta: '10:15',                note: 'Когда убираешь лишний шум, остаётся лишь шаг и дыхание.' },
      { id: 3, dayIso: '2026-11-27', dayLabel: 'Вчера · 27 ноя',   dayHours: '2 ч 10 м', type: 'milestone', elementId: 'wind',  craftId: 'c5', minutes: 0,  title: 'Ступень мастерства: Подмастерье (修)',   meta: 'Гитара · 20 ч',        note: '' },
      { id: 4, dayIso: '2026-11-27', dayLabel: 'Вчера · 27 ноя',   dayHours: '2 ч 10 м', type: 'practice',  elementId: 'fire',  craftId: 'c4', minutes: 65, title: 'Силовые и бег · 1 ч 05 м',              meta: 'Вручную · +65 Мон',    note: 'Ровный темп на холоде, без спешки.' },
      { id: 5, dayIso: '2026-11-24', dayLabel: '24 ноя',           dayHours: '1 ч 40 м', type: 'milestone', elementId: 'water', craftId: 'c3', minutes: 0,  title: 'Победа в Поединке: «Книга Пяти Колец»', meta: '+150 Мон · Оттиск 勝', note: 'Конспект по пяти стихиям собран.' }
    ],

    teahouse: [
      { id: 1, title: 'Хороший фильтр-кофе и выпечка в кофейне',        price: 120,  kind: 'Многоразовая',             cooldownDaysLeft: 0, redeemedCount: 2, once: false },
      { id: 2, title: 'Спокойный вечер с книгой или игрой без спешки',  price: 240,  kind: 'Многоразовая · 1 раз/нед', cooldownDaysLeft: 3, redeemedCount: 1, once: false },
      { id: 3, title: 'Томик манги Vagabond (VIZBIG Edition) на полку', price: 1400, kind: 'Разовая награда',          cooldownDaysLeft: 0, redeemedCount: 0, once: true }
    ],
    teaHistory: [
      { title: 'Хороший фильтр-кофе и выпечка в кофейне', price: 120, date: '26 ноя' },
      { title: 'Спокойный вечер с книгой или игрой без спешки', price: 240, date: '24 ноя' }
    ],

    chronicle: generateChronicleDays(364),
    inspectedDay: null,
    justDoneMissionId: null,
    justBoughtTeaId: null
  };

  let swHandle = null;

  /* ==========================================================================
     HELPERS
     ========================================================================== */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getTotalMinutes() { return Math.round(STATE.crafts.reduce((acc, c) => acc + c.hours.all * 60, 0)); }
  function formatHours(mins) { return `${Math.floor(mins / 60)} ч ${String(mins % 60).padStart(2, '0')} м`; }
  function formatElHours(hf) {
    const tm = Math.round(hf * 60), h = Math.floor(tm / 60), m = tm % 60;
    return m === 0 ? `${h} ч` : `${h} ч ${m} м`;
  }
  function formatClock(sec) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  function getRankInfo() {
    const hours = getTotalMinutes() / 60;
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if (hours >= RANKS[i].minH) idx = i;
    const current = RANKS[idx], next = RANKS[idx + 1] || null;
    const pct = next ? Math.min(100, Math.round(((hours - current.minH) / (next.minH - current.minH)) * 100)) : 100;
    return { current, next, pct, step: idx + 1 };
  }
  function getMastery(hours) {
    let m = MASTERY_TIERS[0];
    for (const t of MASTERY_TIERS) if (hours >= t.minH) m = t;
    return m;
  }
  function getCraft(id) { return STATE.crafts.find(c => c.id === id) || STATE.crafts.find(c => !c.archived) || STATE.crafts[0]; }
  function getElement(id) { return ELEMENTS.find(e => e.id === id) || ELEMENTS[0]; }
  function getElementHours(elId, period) { return STATE.crafts.filter(c => c.elementId === elId).reduce((s, c) => s + (c.hours[period] || 0), 0); }
  function isSwActiveOrAttention() { return STATE.sw.running || STATE.sw.paused || STATE.sw.seconds > 0 || STATE.offline; }

  /* ==========================================================================
     ADAPTIVE KINETIC CANVAS (Desktop right-zone / Mobile gentle low-CPU flow)
     ========================================================================== */
  (function initKineticCanvas() {
    const canvas = document.getElementById('kineticCanvas');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, t = 0;

    const leaves = Array.from({ length: 22 }, (_, i) => ({
      rx: 0.45 + ((i * 37) % 55) / 100,
      y: (i * 59) % 860,
      vx: 0.35 + (i % 5) * 0.16,
      vy: 0.22 + (i % 4) * 0.14,
      swayAmp: 0.45 + (i % 3) * 0.25,
      swayPhase: i * 0.9,
      size: 6 + (i % 5) * 2.2,
      kind: i % 3 === 0 ? 'crimson' : (i % 4 === 0 ? 'gold' : 'ink'),
      rot: i * 0.7,
      vRot: 0.010 + (i % 3) * 0.006,
      alpha: 0.34 + (i % 4) * 0.10
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const shell = document.getElementById('stageShell');
      if (STATE.viewport === 'desktop') {
        w = window.innerWidth;
        h = window.innerHeight;
      } else if (shell) {
        w = shell.clientWidth || 374;
        h = shell.clientHeight || 780;
      }
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawRibbon(startX, yRatio, amp, freq, speed, color, lineW, slopeY, phase) {
      ctx.save();
      ctx.beginPath();
      const span = Math.max(w - startX, 240);
      const baseY = h * yRatio;
      for (let x = startX; x <= w + 24; x += 20) {
        const u = (x - startX) / span;
        const wave = Math.sin(x * freq - t * speed + phase) * amp
                   + Math.cos(x * freq * 1.75 - t * speed * 1.15 + phase) * (amp * 0.28);
        const y = baseY + wave + (u - 0.5) * slopeY;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineW;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    function drawLeaf(x, y, size, rot, color, isSlashSpark) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      if (isSlashSpark) {
        ctx.fillRect(-size, -0.9, size * 2.1, 1.8);
      } else {
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.quadraticCurveTo(-size * 0.15, -size * 0.42, size, 0);
        ctx.quadraticCurveTo(-size * 0.15, size * 0.42, -size, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      const isMob = STATE.viewport === 'mobile';
      const speedMul = STATE.sw.running ? 1.40 : 0.95;

      // In mobile "banner" mode, draw delicate leaves ONLY inside the top art banner zone (y < 230)!
      if (isMob && STATE.mobArt === 'banner') {
        const isDuel = STATE.section === 'challenges';
        drawRibbon(0, 0.24, 10, 0.012, 0.8 * speedMul, 'rgba(193, 18, 31, 0.26)', 2.0, -35, 0.4);
        leaves.slice(0, 10).forEach(p => {
          p.rx += (p.vx * speedMul * 0.9) / 420;
          p.y += (0.28 + Math.sin(t * 1.5 + p.swayPhase) * 0.3) * speedMul;
          p.rot += p.vRot;
          if (p.rx > 1.05) p.rx = 0.25;
          if (p.y > 220) { p.y = 66; p.rx = 0.30 + ((p.rx * 71) % 0.68); }
          if (p.y < 60) p.y = 74;
          const color = p.kind === 'crimson' ? 'rgba(193, 18, 31, 0.56)' : (p.kind === 'gold' ? 'rgba(169, 131, 54, 0.52)' : 'rgba(9, 9, 11, 0.36)');
          drawLeaf(p.rx * w, p.y, p.size * 0.78, isDuel ? -0.58 : p.rot, color, isDuel);
        });
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        const g = ctx.createLinearGradient(0, 72, 0, 232);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.25, 'rgba(0,0,0,1)');
        g.addColorStop(0.80, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
        return;
      }

      const startX = isMob ? -10 : Math.floor(w * 0.42);
      if (STATE.section === 'path') {
        drawRibbon(startX, 0.82, 22, 0.0038, 0.90 * speedMul, 'rgba(193, 18, 31, 0.34)', 3.0, -110, 0);
        drawRibbon(startX, 0.87, 26, 0.0030, 0.65 * speedMul, 'rgba(9, 9, 11, 0.15)', 5.5, -125, 2.8);
      } else if (STATE.section === 'challenges') {
        drawRibbon(startX, 0.54, 14, 0.0046, 1.30 * speedMul, 'rgba(193, 18, 31, 0.30)', 2.5, -210, 0.5);
        drawRibbon(startX, 0.59, 10, 0.0054, 1.55 * speedMul, 'rgba(9, 9, 11, 0.16)', 1.5, -190, 2.2);
      } else if (STATE.section === 'rings') {
        drawRibbon(startX, 0.32, 26, 0.0032, 0.60 * speedMul, 'rgba(169, 131, 54, 0.32)', 2.4, -70, 0.4);
        drawRibbon(startX, 0.78, 18, 0.0028, 0.46 * speedMul, 'rgba(9, 9, 11, 0.12)', 3.0, 35, 2.6);
      } else if (STATE.section === 'teahouse') {
        drawRibbon(startX, 0.40, 20, 0.0034, 0.45 * speedMul, 'rgba(169, 131, 54, 0.28)', 2.2, -80, 0.9);
        drawRibbon(startX, 0.47, 14, 0.0038, 0.55 * speedMul, 'rgba(193, 18, 31, 0.20)', 1.4, -65, 2.5);
      } else {
        drawRibbon(startX, 0.76, 18, 0.0036, 0.65 * speedMul, 'rgba(193, 18, 31, 0.26)', 2.2, -70, 1.1);
        drawRibbon(startX, 0.82, 22, 0.0030, 0.50 * speedMul, 'rgba(9, 9, 11, 0.13)', 3.8, -80, 2.7);
      }

      const isDuel = STATE.section === 'challenges';
      const isTea = STATE.section === 'teahouse';
      const isRings = STATE.section === 'rings';
      const activeLeaves = isMob ? leaves.slice(0, 11) : leaves;

      activeLeaves.forEach(p => {
        p.rx += (p.vx * speedMul * (isDuel ? 1.8 : 1.0)) / Math.max(w, isMob ? 420 : 900);
        p.y += (isDuel ? -1.0 : (p.vy + Math.sin(t * 1.4 + p.swayPhase) * p.swayAmp)) * speedMul;
        p.rot += p.vRot * (isDuel ? 0 : 1);

        const minRx = isMob ? 0.10 : 0.44;
        if (p.rx > 1.04) { p.rx = minRx; p.y = (p.y + h * 0.37) % h; }
        if (p.y > h + 24) { p.y = -18; p.rx = minRx + ((p.rx * 73) % (1 - minRx)); }
        if (p.y < -24) { p.y = h + 18; }

        let color;
        if (p.kind === 'crimson') color = `rgba(193, 18, 31, ${Math.min(0.76, p.alpha + (isTea ? 0.18 : 0.10)).toFixed(2)})`;
        else if (p.kind === 'gold') color = `rgba(169, 131, 54, ${Math.min(0.72, p.alpha + (isRings || isTea ? 0.18 : 0.04)).toFixed(2)})`;
        else color = `rgba(9, 9, 11, ${(p.alpha * 0.82).toFixed(2)})`;

        drawLeaf(p.rx * w, p.y, isMob ? p.size * 0.82 : p.size, isDuel ? -0.58 : p.rot, color, isDuel);
      });

      // Desktop: horizontal feather mask keeping left reading zone 100% clear!
      if (!isMob) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        const grad = ctx.createLinearGradient(w * 0.44, 0, w * 0.62, 0);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(0,0,0,1)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }

    function loop() {
      if (STATE.fxOn && STATE.motion === 'full' && !document.hidden) {
        t += 0.016;
        drawFrame();
      }
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    window._resizeKinetic = resize;
    resize();
    drawFrame();
    requestAnimationFrame(loop);
  })();

  document.addEventListener('mousemove', (e) => {
    if (STATE.viewport !== 'desktop' || STATE.motion !== 'full' || !STATE.fxOn) return;
    const dx = (e.clientX / window.innerWidth - 0.5) * -9;
    const dy = (e.clientY / window.innerHeight - 0.5) * -5;
    const bg = document.getElementById('sceneBackdrop');
    if (bg) bg.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.02)`;
  });

  /* ==========================================================================
     SCREEN RENDERERS
     ========================================================================== */
  function renderMobileArtBanner(secObj, titleOverride, eyebrowOverride) {
    if (STATE.viewport !== 'mobile' || STATE.mobArt !== 'banner' || STATE.pureInk) return '';
    const bgUrl = (secObj.id === 'path' && STATE.customBgUrl) ? STATE.customBgUrl : secObj.bg;
    return `
      <div class="mob-art-banner" style="background-image:url('${bgUrl}');--mob-banner-pos:${secObj.mobBannerPos || '86% center'}">
        <div class="mob-art-banner-inner">
          <div class="eyebrow"><span class="eyebrow-slash"></span><span>${esc(eyebrowOverride || secObj.eyebrow)}</span></div>
          <h1 class="page-h1" style="margin-top:4px">${esc(titleOverride || secObj.label)}</h1>
        </div>
      </div>
    `;
  }

  function renderRotatingKanjiEmblem() {
    const ringChars = ['旅','弟','浪','剣','求','鍛','達','師','聖','無'];
    const labels = ringChars.map((ch, i) => {
      const angle = (i * 36 - 90) * (Math.PI / 180);
      const x = 61 + Math.cos(angle) * 50;
      const y = 61 + Math.sin(angle) * 50 + 4;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="Yuji Syuku, serif" font-size="10.5" fill="${i < 5 ? '#C1121F' : 'rgba(9,9,11,0.38)'}">${ch}</text>`;
    }).join('');
    return `
      <div class="rank-emblem" title="Кольцо десяти ступеней Пути">
        <svg class="rank-emblem-ring" viewBox="0 0 122 122">
          <circle cx="61" cy="61" r="43" fill="none" stroke="rgba(9,9,11,0.20)" stroke-width="1.2" stroke-dasharray="18 6"/>
          ${labels}
        </svg>
        ${STATE.pureInk
          ? `<span class="hanko" style="width:42px;height:42px;font-size:22px">道</span>`
          : `<img src="./assets/hero-ronin-ink.png" alt="Силуэт воина" class="rank-emblem-img" />`}
      </div>
    `;
  }

  function renderSectionPath() {
    if (STATE.mode === 'onboarding') return renderOnboardingPath();
    const secObj = SECTIONS[0];
    const { current, next, pct, step } = getRankInfo();
    const totalMins = getTotalMinutes();
    const sw = STATE.sw;
    const activeCrafts = STATE.crafts.filter(c => !c.archived);
    const isDeepFocus = sw.seconds >= 7200;
    const isWarn4h = sw.seconds >= 14400 && sw.seconds < 18000;
    const isAutoCap = sw.seconds >= 18000;

    const activeDuelsCount = STATE.duels.filter(d => !d.won).length;
    const activeMissionsCount = STATE.missions.filter(m => !m.done).length;
    const todayTodosCount = STATE.todos.filter(t => !t.done && (t.due === 'Сегодня' || t.important)).length;

    return `
      <div class="stage-col scene-enter">
        ${renderMobileArtBanner(secObj, 'Путь воина', `Ранг · ступень ${String(step).padStart(2, '0')} / 10`)}

        <div class="v-surface">
          <div class="path-header-row">
            <div style="min-width:0;flex:1">
              <div class="eyebrow"><span class="eyebrow-slash"></span><span>Ранг пути · ступень ${String(step).padStart(2, '0')} / 10</span></div>
              <h1 class="display-hero">${current.name}</h1>
            </div>
            ${renderRotatingKanjiEmblem()}
          </div>

          <div style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--ink-charcoal)" class="tnum">
              <span><strong>${formatHours(totalMins)}</strong> практики</span>
              <span>${next ? `До «${next.name}» (${next.minH} ч) · ${pct}%` : 'Вершина пути'}</span>
            </div>
            <div class="razor-progress"><div class="razor-progress-fill" style="width:${pct}%"></div></div>
          </div>

          <div class="path-stats-strip tnum">
            <div>
              <div class="path-stat-k">Боевой счёт</div>
              <div class="path-stat-v">
                <span style="color:var(--crimson)">Побед ${STATE.duelRecord.wins}</span>
                <span style="color:var(--ink-faint);margin:0 4px">·</span>
                <span>Пораж. ${STATE.duelRecord.losses}</span>
                <span style="color:var(--ink-faint);margin:0 4px">·</span>
                <span>Отст. ${STATE.duelRecord.retreats}</span>
              </div>
            </div>
            <div>
              <div class="path-stat-k">Казна Чайной</div>
              <div class="path-stat-v" style="color:var(--gold)">
                <span style="font-family:var(--font-kanji)">文</span> ${STATE.mon.toLocaleString('ru-RU')} Мон
              </div>
            </div>
          </div>
        </div>

        <div class="v-surface">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div class="eyebrow"><span>Активный секундомер</span></div>
            <div style="min-width:190px;flex:1;max-width:270px">
              <select class="k-select" data-sw-craft aria-label="Ремесло секундомера">
                ${activeCrafts.map(c => {
                  const el = getElement(c.elementId);
                  const ms = getMastery(c.hours.all);
                  return `<option value="${c.id}" ${c.id === sw.craftId ? 'selected' : ''}>${el.kanji} ${esc(c.name)} · ${ms.name}</option>`;
                }).join('')}
              </select>
            </div>
          </div>

          <div class="hero-sw-clock-wrap">
            <div class="hero-sw-clock ${sw.running ? 'is-running' : ''}">${formatClock(sw.seconds)}</div>
            <div style="font-size:12px;color:var(--ink-muted)" class="tnum">
              <div>К записи: <strong style="color:var(--ink-black)">${Math.floor(sw.seconds / 60)} мин</strong></div>
              <div style="color:var(--gold);font-weight:600">+${Math.floor(sw.seconds / 60)} Мон</div>
            </div>
          </div>

          ${sw.shortWarning ? `<div class="k-alert" style="margin-bottom:10px">Практика короче 1 минуты не записывается.</div>` : ''}
          ${isDeepFocus && !isWarn4h && !isAutoCap ? `<div class="k-alert is-gold" style="margin-bottom:10px">Порог «Глубокий фокус» (≥ 2 ч) достигнут — паузы не сбрасывают засчёт.</div>` : ''}
          ${isWarn4h ? `<div class="k-alert" style="margin-bottom:10px">Секундомер идёт 4 часа — вы всё ещё в практике? На 5:00 автостоп.</div>` : ''}
          ${isAutoCap ? `<div class="k-alert" style="margin-bottom:10px">Автостоп на 5:00: время сохранено. Урежьте лишний хвост ниже.</div>` : ''}

          ${sw.finishMode ? `
            <div style="display:flex;flex-direction:column;gap:11px;padding-top:10px;border-top:1px solid var(--ink-line)">
              <div style="display:flex;justify-content:space-between;font-size:13px" class="tnum">
                <span>Зафиксировать длительность</span>
                <strong>${sw.trimMinutes} мин (+${sw.trimMinutes} Мон)</strong>
              </div>
              <input type="range" min="1" max="${Math.max(1, Math.floor(sw.seconds / 60))}" value="${sw.trimMinutes}" data-sw-trim style="accent-color:var(--crimson)" />
              <input class="k-input" type="text" placeholder="Короткая заметка в Свиток…" value="${esc(sw.note)}" data-sw-note />
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="k-btn k-btn-crimson k-btn-sm" data-sw-action="confirm-save">Сохранить Практику</button>
                <button class="k-btn k-btn-ghost k-btn-sm" data-sw-action="cancel-finish">Вернуться</button>
              </div>
            </div>
          ` : `
            <div class="sw-actions-row">
              ${!sw.running && !isAutoCap
                ? `<button class="k-btn k-btn-primary" data-sw-action="start">${ICONS.play} ${sw.paused && sw.seconds > 0 ? 'Продолжить' : 'Начать Практику'}</button>`
                : (!isAutoCap ? `<button class="k-btn" data-sw-action="pause">${ICONS.pause} Пауза</button>` : '')}
              ${sw.seconds > 0 ? `<button class="k-btn k-btn-crimson" data-sw-action="finish">${ICONS.stop} Завершить</button>` : ''}
              ${sw.seconds > 0 ? `<button class="k-btn k-btn-ghost" data-sw-action="reset">${ICONS.reset} Сброс</button>` : ''}
              <button class="k-btn k-btn-ghost" data-open-modal="manual">${ICONS.plus} Вручную</button>
            </div>
          `}
        </div>

        <div class="today-beacon tnum">
          <span class="eyebrow" style="margin-right:2px"><span>Сегодня</span></span>
          <button class="beacon-link" data-nav="challenges">Поединки: <strong>${activeDuelsCount}</strong></button>
          <span class="beacon-sep">·</span>
          <button class="beacon-link" data-nav="challenges">Миссии: <strong>${activeMissionsCount}</strong></button>
          <span class="beacon-sep">·</span>
          <button class="beacon-link" data-nav="todos">Дела: <strong>${todayTodosCount}</strong> ${ICONS.arrow}</button>
        </div>

        ${STATE.showQuotes ? `
          <blockquote class="quiet-whisper">
            «Пойми, что значит идти по пути — и ты увидишь путь во всём.»
            <cite>Миямото Мусаси · Книга Пяти Колец</cite>
          </blockquote>
        ` : ''}
      </div>
    `;
  }

  function renderOnboardingPath() {
    if (STATE.onboardingStep === 'guide') {
      return `
        <div class="stage-col scene-enter">
          <div class="v-surface">
            <div class="eyebrow"><span class="eyebrow-slash"></span><span>Первый вход · 1 из 2</span></div>
            <h1 class="display-hero">Путник</h1>
            <p style="font-size:14px;color:var(--ink-charcoal);margin:10px 0 4px"><strong>Как устроен Путь</strong> — пять опорных понятий:</p>
            <ul class="guide-list">
              <li><span class="guide-kanji">五</span><div><strong>Пять колец и Ремёсла</strong> — ваши направления развития по 5 Стихиям.</div></li>
              <li><span class="guide-kanji">道</span><div><strong>Практика</strong> — честное время в секундомере или вручную; растит Ранг и приносит Мон.</div></li>
              <li><span class="guide-kanji">決</span><div><strong>Испытания</strong> — регулярные Миссии и крупные Поединки с этапами.</div></li>
              <li><span class="guide-kanji">事</span><div><strong>Список дел</strong> — лёгкие повседневные Дела со слабыми связями.</div></li>
              <li><span class="guide-kanji">茶</span><div><strong>Свиток и Чайная</strong> — хроника пути и личные награды за Мон.</div></li>
            </ul>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="k-btn k-btn-primary" style="width:100%" data-onboard-next>Понятно, создать первое Ремесло ${ICONS.arrow}</button>
              <button class="k-btn k-btn-ghost k-btn-sm" data-mode-set="normal">Вернуться к полному демо</button>
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="stage-col scene-enter">
        <div class="v-surface">
          <div class="eyebrow"><span class="eyebrow-slash"></span><span>Первый вход · 2 из 2</span></div>
          <h1 class="page-h1">Первое Ремесло</h1>
          <form id="onboardCraftForm" style="display:flex;flex-direction:column;gap:13px;margin-top:12px">
            <div class="field"><label class="field-label">Название Ремесла</label><input class="k-input" name="name" required placeholder="Например: Программирование, Гитара, Бег…" /></div>
            <div class="field"><label class="field-label">Выберите 1 из 5 Стихий</label>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${ELEMENTS.map((el, idx) => `
                  <label style="display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid var(--ink-line-strong);border-radius:4px;cursor:pointer;background:rgba(255,255,255,0.9)">
                    <input type="radio" name="elementId" value="${el.id}" ${idx === 0 ? 'checked' : ''} style="accent-color:var(--crimson)" />
                    <span class="el-kanji" style="color:${el.color}">${el.kanji}</span>
                    <div style="font-size:13px"><strong>${el.name}</strong> — <span style="color:var(--ink-muted)">${el.desc}</span></div>
                  </label>
                `).join('')}
              </div>
            </div>
            <button type="submit" class="k-btn k-btn-primary">Сохранить и открыть секундомер</button>
            <button type="button" class="k-btn k-btn-ghost k-btn-sm" data-onboard-back>Назад к памятке</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderSectionChallenges() {
    const secObj = SECTIONS[1];
    const isMob = STATE.viewport === 'mobile';

    if (STATE.mode === 'empty') {
      return `
        <div class="stage-col scene-enter">
          ${renderMobileArtBanner(secObj)}
          <div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Поединки и Миссии</span></div><h1 class="page-h1">Испытания</h1></div>
          <div class="v-surface"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><span style="font-size:13.5px;color:var(--ink-muted)">Активных Поединков нет (0/3)</span><button class="k-btn k-btn-sm" data-open-modal="duel">${ICONS.plus} Поединок</button></div></div>
          <div class="v-surface empty-silence"><span class="hanko">決</span><div style="font-family:var(--font-display);font-size:23px;font-weight:700">Тишина перед вызовом</div><button class="k-btn k-btn-primary" data-open-modal="mission">${ICONS.plus} Первая Миссия</button></div>
        </div>
      `;
    }

    const activeDuel = STATE.duels.find(d => d.id === STATE.activeDuelId) || STATE.duels[0];
    const craft = activeDuel ? getCraft(activeDuel.craftId) : null;
    const el = craft ? getElement(craft.elementId) : ELEMENTS[0];
    const doneStages = activeDuel ? activeDuel.stages.filter(s => s.done).length : 0;
    const allDone = activeDuel ? doneStages === activeDuel.stages.length : false;
    const animClass = STATE.motion === 'full' ? 'hanko-anim-full' : (STATE.motion === 'calm' ? 'hanko-anim-calm' : '');

    // Compact 3-column horizontal slots (on mobile keeps active Duel right above the fold!)
    const slotsHtml = [0, 1, 2].map(idx => {
      const d = STATE.duels[idx];
      if (!d) {
        return `<button class="duel-slot-btn is-empty" data-open-modal="duel">${ICONS.plus}<span style="font-size:${isMob ? '10.5px' : '12px'};font-weight:600">${isMob ? 'Поединок' : 'Объявить Поединок'}</span></button>`;
      }
      const stDone = d.stages.filter(s => s.done).length;
      const isAct = activeDuel && d.id === activeDuel.id;
      return `
        <button class="duel-slot-btn ${isAct ? 'is-active' : ''}" data-select-duel="${d.id}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;width:100%">
            <span style="font-size:9.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${d.won ? 'var(--crimson)' : 'var(--ink-muted)'}">${d.won ? '勝' : `${idx + 1}/3`}</span>
            <span class="tnum" style="font-size:11px;font-weight:700;color:var(--ink-black)">${stDone}/${d.stages.length}</span>
          </div>
          <div style="font-size:${isMob ? '11.5px' : '13px'};font-weight:700;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(d.title)}</div>
        </button>
      `;
    }).join('');

    const groups = [{ key: 'daily', label: 'Ежедневные' }, { key: 'weekly', label: 'Еженедельные' }, { key: 'once', label: 'Разовые' }];

    return `
      <div class="stage-col is-wide scene-enter">
        ${renderMobileArtBanner(secObj, 'Испытания', `Поединки (${STATE.duels.length}/3) и Миссии`)}
        <div class="mob-hide-when-banner">
          <div class="eyebrow"><span class="eyebrow-slash"></span><span>Поединки (${STATE.duels.length}/3) и Миссии</span></div>
          <h1 class="page-h1">Испытания</h1>
        </div>

        <div class="duel-slots">${slotsHtml}</div>

        ${activeDuel ? `
          <div class="v-surface">
            <div class="duel-head-with-art">
              <div style="min-width:0;flex:1">
                <div class="eyebrow"><span class="eyebrow-slash"></span><span>Поединок · до ${esc(activeDuel.deadline)}</span></div>
                <h2 class="section-h2" style="margin-top:5px">${esc(activeDuel.title)}</h2>
                <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;align-items:center" class="tnum">
                  ${craft ? `<span class="badge-tag"><span style="color:${el.color};font-family:var(--font-brush)">${el.kanji}</span> ${esc(craft.name)}</span>` : ''}
                  <span class="badge-tag is-gold">文 +${activeDuel.monReward} Мон</span>
                  ${craft ? `<button class="k-btn k-btn-ghost k-btn-xs" data-quick-start-craft="${craft.id}">${ICONS.play}</button>` : ''}
                  <button class="k-btn k-btn-ghost k-btn-xs" data-toggle-overdue="${activeDuel.id}">${activeDuel.overdue ? 'Снять срок' : 'Просрочка'}</button>
                </div>
              </div>
              ${!STATE.pureInk ? `<div class="duel-boulder-wrap ${activeDuel.won ? 'is-split' : ''}"><img src="./assets/duel-boulder-ink.png" alt="Расколотый камень" /></div>` : ''}
            </div>

            ${activeDuel.overdue && !activeDuel.won ? `
              <div class="k-alert" style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span><strong>Срок истёк.</strong> Выберите исход:</span>
                <div style="display:flex;gap:6px">
                  <button class="k-btn k-btn-xs" data-duel-extend="${activeDuel.id}">Продлить</button>
                  <button class="k-btn k-btn-danger k-btn-xs" data-duel-lose="${activeDuel.id}">Поражение</button>
                </div>
              </div>
            ` : ''}

            <div style="margin:12px 0">
              ${activeDuel.stages.map(st => {
                const linkedTodo = STATE.todos.find(t => t.duelStageId === st.id);
                return `
                  <div class="stage-row ${st.done ? 'is-done' : ''}">
                    <div class="stage-row-main" data-duel-stage="${activeDuel.id}:${st.id}">
                      <span class="k-check ${st.done ? 'is-checked' : ''}">${st.done ? ICONS.check : ''}</span>
                      <span class="stage-text" style="font-size:14px">${esc(st.text)}</span>
                    </div>
                    ${linkedTodo
                      ? `<span class="badge-tag" style="font-size:10.5px;flex-shrink:0">В Делах</span>`
                      : `<button class="k-btn k-btn-ghost k-btn-xs" data-push-stage-todo="${activeDuel.id}:${st.id}">→ Дела</button>`}
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                ${activeDuel.won
                  ? `<span class="hanko hanko-sm">勝</span><strong style="color:var(--crimson);font-size:13.5px">Победа (+${activeDuel.monReward} Мон)</strong><button class="k-btn k-btn-xs" data-duel-reset="${activeDuel.id}">Сбросить</button>`
                  : `<button class="k-btn k-btn-crimson ${isMob ? 'k-btn-sm' : ''}" data-duel-win="${activeDuel.id}" ${allDone ? '' : 'disabled'}>${ICONS.sword} Зафиксировать победу</button>`}
              </div>
              ${!activeDuel.won ? `<button class="k-btn k-btn-ghost k-btn-xs" data-duel-retreat="${activeDuel.id}">Отступить</button>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="v-surface">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px">
            <div class="eyebrow"><span class="eyebrow-slash"></span><span>Миссии · 0 Мон · 完</span></div>
            <button class="k-btn k-btn-sm" data-open-modal="mission">${ICONS.plus} Миссия</button>
          </div>
          ${groups.map(g => {
            const list = STATE.missions.filter(m => m.rhythm === g.key);
            if (!list.length) return '';
            return `
              <div style="margin-top:10px">
                <div style="font-size:10.5px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:var(--ink-muted);margin-bottom:3px">${g.label}</div>
                ${list.map(m => `
                  <div class="mission-item ${STATE.justDoneMissionId === m.id ? 'is-just-done' : ''}">
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:600;font-size:14px;${m.done ? 'color:var(--ink-muted);text-decoration:line-through' : ''}">${esc(m.title)}</div>
                      <div style="font-size:12px;color:var(--ink-muted);margin-top:2px" class="tnum">${esc(m.kind)} · ${m.done ? 'Выполнена' : esc(m.progressText)}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
                      ${!m.done && m.craftId ? `<button class="k-btn k-btn-ghost k-btn-xs" data-quick-start-craft="${m.craftId}">${ICONS.play}</button>` : ''}
                      ${m.done
                        ? `<span class="hanko hanko-sm ${STATE.justDoneMissionId === m.id ? animClass : ''}">完</span>`
                        : `<button class="k-btn k-btn-xs" data-mission-done="${m.id}">Готово</button>`}
                    </div>
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}

          <details class="k-details" style="margin-top:12px">
            <summary>▸ Архив Поединков (${STATE.archivedDuels.length})</summary>
            <div style="padding-top:4px">
              ${STATE.archivedDuels.map(ad => `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--ink-line);font-size:13px">
                  <div><div style="font-weight:600">${esc(ad.title)}</div><div style="font-size:11.5px;color:var(--ink-muted)" class="tnum">${ad.outcome} · ${ad.date}</div></div>
                  ${ad.outcome === 'Поражение' ? `<button class="k-btn k-btn-crimson k-btn-xs" data-revenge="${ad.id}">Реванш</button>` : `<span class="badge-tag">勝</span>`}
                </div>
              `).join('')}
            </div>
          </details>
        </div>
      </div>
    `;
  }

  function renderSectionRings() {
    const secObj = SECTIONS[2];
    const tab = STATE.ringsTab;
    const isMob = STATE.viewport === 'mobile';
    return `
      <div class="stage-col is-wide scene-enter">
        ${renderMobileArtBanner(secObj)}
        <div class="stage-header-card">
          <div class="mob-hide-when-banner">
            <div class="eyebrow"><span class="eyebrow-slash"></span><span>Профиль воина</span></div>
            <h1 class="page-h1">Пять колец</h1>
          </div>
          <div class="subtabs" role="tablist">
            <button class="subtab-btn ${tab === 'crafts' ? 'is-active' : ''}" data-rings-tab="crafts">${isMob ? 'Кольца' : 'Кольца и Ремёсла'}</button>
            <button class="subtab-btn ${tab === 'chronicle' ? 'is-active' : ''}" data-rings-tab="chronicle">${isMob ? 'Летопись' : 'Летопись пути'}</button>
            <button class="subtab-btn ${tab === 'achievements' ? 'is-active' : ''}" data-rings-tab="achievements">${isMob ? 'Вехи (14)' : 'Достижения (14)'}</button>
          </div>
        </div>
        ${tab === 'crafts' ? renderRingsCraftsSubtab() : ''}
        ${tab === 'chronicle' ? renderRingsChronicleSubtab() : ''}
        ${tab === 'achievements' ? renderRingsAchievementsSubtab() : ''}
      </div>
    `;
  }

  function renderRingsCraftsSubtab() {
    const period = STATE.radarPeriod;
    const cx = 112, cy = 112, R = 74;
    const vals = ELEMENTS.map(e => getElementHours(e.id, period));
    const maxSqrt = Math.sqrt(Math.max(...vals, 0.1));
    function pt(i, r) { const a = (-90 + i * 72) * (Math.PI / 180); return [cx + Math.cos(a) * R * r, cy + Math.sin(a) * R * r]; }
    const rings = [0.33, 0.66, 1.0].map(r => `<polygon points="${ELEMENTS.map((_, i) => pt(i, r).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="rgba(9,9,11,0.16)" stroke-width="${r === 1 ? 1.2 : 0.8}" stroke-dasharray="${r < 1 ? '3 4' : ''}"/>`).join('');
    const spokes = ELEMENTS.map((el, i) => { const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.26); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(9,9,11,0.11)" stroke-width="1"/><text x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}" text-anchor="middle" font-family="Yuji Syuku, serif" font-size="16" fill="${el.color}">${el.kanji}</text>`; }).join('');
    const dataPts = ELEMENTS.map((el, i) => pt(i, Math.max(0.10, Math.sqrt(vals[i]) / maxSqrt)));
    const polyStr = dataPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const dots = dataPts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${ELEMENTS[i].color}" stroke="#FFFFFF" stroke-width="1.6"/>`).join('');
    const archived = STATE.crafts.filter(c => c.archived);

    return `
      <div class="v-surface">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
          <span class="eyebrow"><span>Радар (√часы)</span></span>
          <div class="chip-row">
            <button class="k-chip ${period === 'all' ? 'is-active' : ''}" data-period="all">Всё время</button>
            <button class="k-chip ${period === 'm30' ? 'is-active' : ''}" data-period="m30">30 дн</button>
            <button class="k-chip ${period === 'd7' ? 'is-active' : ''}" data-period="d7">7 дн</button>
          </div>
        </div>
        <div class="rings-open-grid">
          <div style="display:flex;justify-content:center">
            <svg width="212" height="212" viewBox="0 0 224 224">
              <circle cx="112" cy="112" r="94" fill="none" stroke="rgba(169,131,54,0.34)" stroke-width="1" stroke-dasharray="10 6"/>
              ${rings}${spokes}
              <polygon points="${polyStr}" fill="rgba(9,9,11,0.09)" stroke="#09090B" stroke-width="2" stroke-linejoin="round"/>
              ${dots}
            </svg>
          </div>
          <div>
            ${ELEMENTS.map((el, idx) => `
              <div style="display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--ink-line);font-size:13px">
                <span class="el-kanji" style="color:${el.color};font-size:18px;text-align:center">${el.kanji}</span>
                <div style="min-width:0"><strong>${el.name}</strong><div style="font-size:11.5px;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(el.desc)}</div></div>
                <strong class="tnum">${formatElHours(vals[idx])}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="v-surface">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px">
          <span class="eyebrow"><span class="eyebrow-slash"></span><span>Стихии и Ремёсла</span></span>
          <button class="k-btn k-btn-primary k-btn-sm" data-open-modal="craft">${ICONS.plus} Ремесло</button>
        </div>
        ${ELEMENTS.map(el => {
          const list = STATE.crafts.filter(c => c.elementId === el.id && !c.archived);
          const totalH = getElementHours(el.id, 'all');
          const isEditing = STATE.editingElementId === el.id;
          return `
            <div class="el-group">
              <div class="el-head">
                <div style="display:flex;align-items:baseline;gap:7px;min-width:0;flex:1;flex-wrap:wrap">
                  <span class="el-kanji" style="color:${el.color}">${el.kanji}</span>
                  <strong>${el.name}</strong>
                  ${isEditing
                    ? `<input class="k-input" style="max-width:210px;padding:3px 7px;font-size:12px" value="${esc(el.desc)}" data-save-el-desc="${el.id}" />`
                    : `<span style="font-size:12px;color:var(--ink-muted);cursor:pointer" data-edit-el="${el.id}">${esc(el.desc)} ✎</span>`}
                </div>
                <strong class="tnum" style="font-size:12.5px">${formatElHours(totalH)}</strong>
              </div>
              ${list.map(c => {
                const ms = getMastery(c.hours.all);
                return `
                  <div class="craft-row">
                    <div style="min-width:0"><span style="font-weight:600">${esc(c.name)}</span> <span class="badge-tag">${ms.name} (${ms.kanji})</span></div>
                    <div style="display:flex;align-items:center;gap:5px;flex-shrink:0" class="tnum">
                      <span style="font-size:12.5px;font-weight:600;margin-right:3px">${formatElHours(c.hours.all)}</span>
                      <button class="k-btn k-btn-ghost k-btn-xs" data-quick-start-craft="${c.id}">${ICONS.play}</button>
                      <button class="k-btn k-btn-ghost k-btn-xs" data-archive-craft="${c.id}">Арх.</button>
                      <button class="k-btn k-btn-ghost k-btn-xs" data-open-danger-craft="${c.id}">${ICONS.trash}</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }).join('')}
        <details class="k-details">
          <summary>▸ Архив Ремёсел (${archived.length})</summary>
          <div style="padding-top:4px">${archived.map(c => `<div class="craft-row" style="opacity:0.75"><span>${esc(c.name)} · <span class="tnum">${formatElHours(c.hours.all)}</span></span><button class="k-btn k-btn-ghost k-btn-xs" data-unarchive-craft="${c.id}">Вернуть</button></div>`).join('')}</div>
        </details>
      </div>
    `;
  }

  function renderRingsChronicleSubtab() {
    const isMob = STATE.viewport === 'mobile';
    const days = isMob ? STATE.chronicle.slice(-119) : STATE.chronicle;
    const active30 = STATE.chronicle.slice(-30).filter(d => d.level > 0).length;
    const inspected = STATE.inspectedDay || days[days.length - 4];

    return `
      <div class="v-surface">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;margin-bottom:10px">
          <span class="eyebrow"><span class="eyebrow-slash"></span><span>${isMob ? '4 мес · свайп ← к прошлому' : 'Летопись пути (12 месяцев)'}</span></span>
          <div style="display:inline-flex;align-items:center;gap:3px;font-size:11px;color:var(--ink-muted)">
            <span class="hm-cell hm-l0" style="cursor:default"></span><span class="hm-cell hm-l1" style="cursor:default"></span><span class="hm-cell hm-l2" style="cursor:default"></span><span class="hm-cell hm-l3" style="cursor:default"></span><span class="hm-cell hm-l4" style="cursor:default"></span>
          </div>
        </div>
        <div class="chronicle-scroll-x" id="chronicleScrollBox">
          <div class="heatmap-grid">
            ${days.map(d => `<div class="hm-cell hm-l${d.level} ${d.duelWin ? 'has-duel-win' : ''} ${inspected && inspected.iso === d.iso ? 'is-selected' : ''}" data-hm-iso="${d.iso}" title="${d.dateLabel}"></div>`).join('')}
          </div>
        </div>
        <div class="path-stats-strip tnum" style="margin-top:12px">
          <div><div class="path-stat-k">За 30 дней</div><div class="path-stat-v">${active30} / 30</div></div>
          <div><div class="path-stat-k">Серия</div><div class="path-stat-v">6 дн</div></div>
          <div><div class="path-stat-k">Лучшая</div><div class="path-stat-v">14 дн</div></div>
        </div>
        ${inspected ? `
          <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px" class="tnum">
            <div><strong>${inspected.dateLabel}</strong> — ${inspected.level === 0 ? 'тишина' : `${inspected.minutes} мин (${inspected.level}/4)`}${inspected.duelWin ? ' · <strong style="color:var(--crimson)">Победа</strong>' : ''}</div>
            <button class="k-btn k-btn-ghost k-btn-xs" data-jump-day="${inspected.iso}">В Свиток ${ICONS.arrow}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderRingsAchievementsSubtab() {
    return `
      <div class="v-surface">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px">
          <span class="eyebrow"><span class="eyebrow-slash"></span><span>8 знаковых вех (3D)</span></span>
          <span style="font-size:11.5px;color:var(--gold);font-weight:700">5 / 8</span>
        </div>
        <div class="medallion-strip">
          ${ICONIC_ACHIEVEMENTS.map(m => `
            <article class="m-card ${m.unlocked ? '' : 'is-sealed'} ${STATE.flipped.has(m.id) ? 'is-flipped' : ''}" data-flip="${m.id}">
              <div class="m-card-inner">
                <div class="m-face m-front">
                  <div style="height:68px;display:flex;align-items:center;justify-content:center;border-bottom:1px solid var(--ink-line);margin-bottom:7px">
                    ${!m.unlocked
                      ? `<span style="font-family:var(--font-display);font-size:22px;color:var(--ink-faint);letter-spacing:0.16em">???</span>`
                      : (m.art && !STATE.pureInk ? `<img src="${m.art}" alt="${esc(m.title)}" style="width:100%;height:100%;object-fit:contain"/>` : `<span class="hanko">${m.kanji}</span>`)}
                  </div>
                  <div style="font-family:var(--font-display);font-size:16px;font-weight:700;line-height:1.1">${esc(m.title)}</div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:3px;line-height:1.25">${esc(m.desc)}</div>
                  <div style="margin-top:auto;font-size:11px;font-weight:700;color:var(--gold)" class="tnum">${m.reward}</div>
                </div>
                <div class="m-face m-back">
                  <span style="font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:#9E9EA7">${m.unlocked ? 'Открыта' : 'Скрыта'}</span>
                  <div><span class="hanko hanko-sm" style="margin:4px auto 6px;border-color:#E53844;color:#FF5A65">${m.kanji}</span><div style="font-family:var(--font-display);font-style:italic;font-size:13.5px;line-height:1.25">${esc(m.quote)}</div></div>
                  <span style="font-size:10px;color:var(--gold-bright)" class="tnum">${m.reward}</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="v-surface">
        <div class="eyebrow" style="margin-bottom:8px"><span class="eyebrow-slash"></span><span>6 серий (I → IV)</span></div>
        <div class="series-grid">
          ${TIERED_SERIES.map(s => {
            const pct = Math.min(100, Math.round((s.cur / s.target) * 100));
            return `
              <div class="series-item">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div style="display:flex;align-items:center;gap:8px"><span class="hanko hanko-sm">${s.kanji}</span><div><div style="font-weight:700;font-size:13.5px">${esc(s.title)} <span style="font-family:var(--font-display);color:var(--crimson)">${s.tier}</span></div><div style="font-size:11.5px;color:var(--ink-muted)" class="tnum">${s.cur} / ${s.target} ${s.unit}</div></div></div>
                  <span style="font-size:11px;font-weight:700;color:var(--gold)" class="tnum">${s.nextReward}</span>
                </div>
                <div class="razor-progress"><div class="razor-progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderSectionTodos() {
    const secObj = SECTIONS[3];
    if (STATE.mode === 'empty') {
      return `<div class="stage-col scene-enter">${renderMobileArtBanner(secObj)}<div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Автономные Дела</span></div><h1 class="page-h1">Список дел</h1></div><div class="v-surface empty-silence"><span style="font-family:var(--font-brush);font-size:32px;color:var(--ink-faint)">事</span><div style="font-family:var(--font-display);font-size:23px;font-weight:700">Список чист</div><button class="k-btn k-btn-primary" data-mode-set="normal">Вернуть демо-дела</button></div></div>`;
    }
    const tags = ['all', ...Array.from(new Set(STATE.todos.map(t => t.tag).filter(Boolean)))];
    let activeList = STATE.todos.filter(t => !t.done);
    if (STATE.todoFilter === 'today') activeList = activeList.filter(t => t.due === 'Сегодня' || t.due === 'Вчера');
    if (STATE.todoFilter === 'important') activeList = activeList.filter(t => t.important);
    if (STATE.todoTag !== 'all') activeList = activeList.filter(t => t.tag === STATE.todoTag);
    activeList.sort((a, b) => Number(b.important) - Number(a.important) || Number(b.due === 'Сегодня') - Number(a.due === 'Сегодня'));
    const doneList = STATE.todos.filter(t => t.done);

    return `
      <div class="stage-col scene-enter">
        ${renderMobileArtBanner(secObj)}
        <div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Автономные Дела · 0 Мон</span></div><h1 class="page-h1">Список дел</h1></div>
        <div class="v-surface">
          <form id="quickTodoForm" style="display:flex;flex-direction:column;gap:10px">
            <div class="quick-add-bar">
              <input class="k-input" name="text" placeholder="+ Добавить дело…" autocomplete="off" />
              <button type="button" class="k-btn k-btn-ghost k-btn-icon" data-toggle-todo-expand title="Параметры">${ICONS.tune}</button>
              <button type="submit" class="k-btn k-btn-primary k-btn-sm">${ICONS.plus}</button>
            </div>
            ${STATE.todoExpandForm ? `
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px;padding-top:8px;border-top:1px solid var(--ink-line)">
                <div class="field"><label class="field-label">Срок</label><select class="k-select" name="due"><option value="">Без срока</option><option value="Сегодня">Сегодня</option><option value="Завтра">Завтра</option></select></div>
                <div class="field"><label class="field-label">Ремесло</label><select class="k-select" name="craftId"><option value="">Без связи</option>${STATE.crafts.filter(c => !c.archived).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
                <div class="field"><label class="field-label">Тег</label><input class="k-input" name="tag" placeholder="Быт…" /></div>
                <label style="display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600;cursor:pointer;padding-top:16px"><input type="checkbox" name="important" style="accent-color:var(--crimson)" /> Важное</label>
              </div>
            ` : ''}
          </form>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px solid var(--ink-line)">
            <div class="chip-row">
              <button class="k-chip ${STATE.todoFilter === 'all' ? 'is-active' : ''}" data-todo-filter="all">Все</button>
              <button class="k-chip ${STATE.todoFilter === 'today' ? 'is-active' : ''}" data-todo-filter="today">Сегодня</button>
              <button class="k-chip is-crimson ${STATE.todoFilter === 'important' ? 'is-active' : ''}" data-todo-filter="important">Важные</button>
            </div>
            <div class="chip-row">${tags.map(tg => `<button class="k-chip ${STATE.todoTag === tg ? 'is-active' : ''}" data-todo-tag="${esc(tg)}">${tg === 'all' ? 'Все теги' : '#' + esc(tg)}</button>`).join('')}</div>
          </div>

          <div style="margin-top:8px">
            ${activeList.length ? activeList.map(t => `
              <div class="todo-row">
                <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;cursor:pointer" data-toggle-todo="${t.id}">
                  <span class="k-check">${t.done ? ICONS.check : ''}</span>
                  <div style="min-width:0">
                    <div class="todo-txt" style="font-size:14.5px;font-weight:500">${esc(t.text)}</div>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">
                      ${t.important ? `<span class="badge-tag is-crimson">Важное</span>` : ''}
                      ${t.due ? `<span class="badge-tag">${esc(t.due)}</span>` : ''}
                      ${t.tag ? `<span class="badge-tag">#${esc(t.tag)}</span>` : ''}
                      ${t.linkLabel ? `<span class="badge-tag">↳ ${esc(t.linkLabel)}</span>` : ''}
                    </div>
                  </div>
                </div>
                ${t.craftId ? `<button class="k-btn k-btn-ghost k-btn-xs" data-quick-start-craft="${t.craftId}">${ICONS.play}</button>` : ''}
              </div>
            `).join('') : `<div style="padding:16px 0;font-size:13px;color:var(--ink-muted)">По этому фильтру активных Дел нет.</div>`}
          </div>

          <details class="k-details">
            <summary>▸ Выполненные (${doneList.length})</summary>
            <div>${doneList.map(t => `<div class="todo-row is-done"><div style="display:flex;align-items:center;gap:10px;cursor:pointer" data-toggle-todo="${t.id}"><span class="k-check is-checked">${ICONS.check}</span><span class="todo-txt" style="font-size:13.5px">${esc(t.text)}</span></div></div>`).join('')}</div>
          </details>
        </div>
      </div>
    `;
  }

  function renderSectionScroll() {
    const secObj = SECTIONS[4];
    const isMob = STATE.viewport === 'mobile';
    const activeFiltersCount = (STATE.scrollElement !== 'all' ? 1 : 0) + (STATE.scrollDateFilter ? 1 : 0);

    let list = STATE.journal.slice();
    if (STATE.scrollType !== 'all') list = list.filter(e => e.type === STATE.scrollType);
    if (STATE.scrollElement !== 'all') list = list.filter(e => e.elementId === STATE.scrollElement);
    if (STATE.scrollDateFilter) list = list.filter(e => e.dayIso === STATE.scrollDateFilter);
    if (STATE.scrollSearch.trim()) {
      const q = STATE.scrollSearch.trim().toLowerCase();
      list = list.filter(e => (e.title + ' ' + e.note + ' ' + e.meta).toLowerCase().includes(q));
    }

    const grouped = [];
    const seen = new Map();
    list.forEach(item => {
      if (!seen.has(item.dayIso)) { const grp = { dayIso: item.dayIso, dayLabel: item.dayLabel, dayHours: item.dayHours, items: [] }; seen.set(item.dayIso, grp); grouped.push(grp); }
      seen.get(item.dayIso).items.push(item);
    });

    return `
      <div class="stage-col is-wide scene-enter">
        ${renderMobileArtBanner(secObj)}
        <div class="stage-header-card">
          <div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Хроника пути</span></div><h1 class="page-h1">Свиток записей</h1></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="k-btn k-btn-primary k-btn-sm" data-open-modal="note">${ICONS.plus} Заметка пути</button>
            <button class="k-btn k-btn-ghost k-btn-sm" data-open-modal="manual">${ICONS.plus} Вручную</button>
          </div>
        </div>

        <div class="v-surface">
          <div style="display:flex;gap:8px;align-items:center">
            <input class="k-input" style="flex:1" placeholder="Поиск по Свитку…" value="${esc(STATE.scrollSearch)}" data-scroll-search />
            ${isMob
              ? `<button class="k-btn k-btn-ghost k-btn-sm" data-toggle-scroll-mob-filters>${ICONS.tune} ${activeFiltersCount ? `(${activeFiltersCount})` : 'Фильтры'}</button>`
              : `<select class="k-select" style="width:185px" data-scroll-el><option value="all" ${STATE.scrollElement === 'all' ? 'selected' : ''}>Все 5 Стихий</option>${ELEMENTS.map(el => `<option value="${el.id}" ${STATE.scrollElement === el.id ? 'selected' : ''}>${el.kanji} ${el.name}</option>`).join('')}</select>`}
          </div>
          ${isMob && STATE.scrollMobileFiltersOpen ? `
            <div style="margin-top:9px;padding-top:9px;border-top:1px solid var(--ink-line)">
              <select class="k-select" data-scroll-el><option value="all" ${STATE.scrollElement === 'all' ? 'selected' : ''}>Все 5 Стихий</option>${ELEMENTS.map(el => `<option value="${el.id}" ${STATE.scrollElement === el.id ? 'selected' : ''}>${el.kanji} ${el.name}</option>`).join('')}</select>
            </div>
          ` : ''}
          <div class="chip-row" style="margin-top:10px">
            <button class="k-chip ${STATE.scrollType === 'all' ? 'is-active' : ''}" data-scroll-type="all">Все</button>
            <button class="k-chip ${STATE.scrollType === 'practice' ? 'is-active' : ''}" data-scroll-type="practice">Практики</button>
            <button class="k-chip ${STATE.scrollType === 'milestone' ? 'is-active' : ''}" data-scroll-type="milestone">Вехи</button>
            <button class="k-chip ${STATE.scrollType === 'note' ? 'is-active' : ''}" data-scroll-type="note">Заметки</button>
            ${STATE.scrollDateFilter ? `<button class="k-chip is-crimson is-active" data-clear-scroll-date>${STATE.scrollDateFilter} ×</button>` : ''}
          </div>
        </div>

        <div class="v-surface">
          ${grouped.length ? grouped.map(grp => `
            <div style="margin-bottom:16px">
              <div class="journal-day-head tnum"><span>${esc(grp.dayLabel)}</span><span style="color:var(--ink-muted)">${esc(grp.dayHours)}</span></div>
              ${grp.items.map(e => `
                <div class="journal-line ${e.type === 'milestone' ? 'is-milestone' : (e.type === 'note' ? 'is-note' : '')}" data-edit-entry="${e.id}">
                  <div class="journal-title" style="font-weight:700;font-size:14px">${esc(e.title)}</div>
                  <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px" class="tnum">${esc(e.meta)}</div>
                  ${e.note ? `<div style="font-family:var(--font-display);font-style:italic;font-size:16.5px;color:var(--ink-charcoal);margin-top:4px">«${esc(e.note)}»</div>` : ''}
                </div>
              `).join('')}
            </div>
          `).join('') : `<div class="empty-silence"><div style="font-family:var(--font-display);font-size:21px;font-weight:700">Записей нет</div>${STATE.scrollDateFilter ? `<button class="k-btn k-btn-ghost k-btn-sm" data-clear-scroll-date>Показать весь Свиток</button>` : ''}</div>`}
        </div>
      </div>
    `;
  }

  function renderSectionTeahouse() {
    const secObj = SECTIONS[5];
    const animClass = STATE.motion === 'full' ? 'hanko-anim-full' : (STATE.motion === 'calm' ? 'hanko-anim-calm' : '');
    const isEmpty = STATE.mode === 'empty' || STATE.teahouse.length === 0;

    return `
      <div class="stage-col scene-enter">
        ${renderMobileArtBanner(secObj)}
        <div class="stage-header-card">
          <div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Личные награды</span></div><h1 class="page-h1">Чайная</h1></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;width:${STATE.viewport === 'mobile' ? '100%' : 'auto'}">
            <div style="font-family:var(--font-display);font-size:28px;font-weight:700;color:var(--gold)" class="tnum"><span style="font-family:var(--font-kanji)">文</span> ${STATE.mon.toLocaleString('ru-RU')} Мон</div>
            <button class="k-btn k-btn-primary k-btn-sm" data-open-modal="reward">${ICONS.plus} Награда</button>
          </div>
        </div>
        ${isEmpty ? `
          <div class="v-surface empty-silence"><span class="hanko">茶</span><div style="font-family:var(--font-display);font-size:23px;font-weight:700">Чайная ждёт наград</div><div style="font-size:13px;color:var(--ink-muted)">Ориентир: 30–60 · 120–240 · 600–1 500 Мон</div><button class="k-btn k-btn-primary k-btn-sm" data-seed-tea>Добавить 3 примера</button></div>
        ` : `
          <div class="v-surface">
            ${STATE.teahouse.map(item => {
              const notEnough = STATE.mon < item.price, onCd = item.cooldownDaysLeft > 0, disabled = notEnough || onCd;
              const btnText = onCd ? `Через ${item.cooldownDaysLeft} дн` : (notEnough ? `Не хватает ${item.price - STATE.mon} Мон` : `${item.price} Мон`);
              return `
                <div class="tea-row">
                  <div style="min-width:0;flex:1"><div style="font-weight:600;font-size:14.5px">${esc(item.title)}</div><div style="font-size:12px;color:var(--ink-muted);margin-top:2px" class="tnum">${esc(item.kind)}${item.redeemedCount ? ` · выпито чаш: ${item.redeemedCount}` : ''}</div></div>
                  <div class="tea-row-actions" style="display:flex;align-items:center;gap:8px;flex-shrink:0">
                    ${STATE.justBoughtTeaId === item.id ? `<span class="hanko hanko-sm ${animClass}">茶</span>` : ''}
                    <button class="k-btn ${disabled ? 'k-btn-ghost' : 'k-btn-gold'} k-btn-sm tnum" data-buy-tea="${item.id}" ${disabled ? 'disabled' : ''}>${btnText}</button>
                  </div>
                </div>
              `;
            }).join('')}
            <details class="k-details" style="margin-top:10px"><summary>▸ Выпитые чаши (${STATE.teaHistory.length})</summary><div style="padding-top:4px">${STATE.teaHistory.map(h => `<div style="display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--ink-line);font-size:12.5px" class="tnum"><span>${esc(h.title)}</span><span style="color:var(--gold);font-weight:600;white-space:nowrap">−${h.price} Мон</span></div>`).join('')}</div></details>
          </div>
        `}
      </div>
    `;
  }

  function renderSectionSettings() {
    const secObj = SECTIONS[6];
    return `
      <div class="stage-col scene-enter">
        ${renderMobileArtBanner(secObj)}
        <div class="mob-hide-when-banner"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Служебный раздел</span></div><h1 class="page-h1">Настройки</h1></div>

        <div class="v-surface">
          <div class="eyebrow" style="margin-bottom:6px"><span class="eyebrow-slash"></span><span>1. Вид и комфорт</span></div>
          <div class="setting-row is-stack-mob">
            <div><div style="font-weight:600;font-size:14px">Режим анимаций</div><div style="font-size:12px;color:var(--ink-muted)">Уважает системные настройки</div></div>
            <div class="chip-row">
              <button class="k-chip ${STATE.motion === 'full' ? 'is-active' : ''}" data-motion-set="full">Полные</button>
              <button class="k-chip ${STATE.motion === 'calm' ? 'is-active' : ''}" data-motion-set="calm">Спокойные</button>
              <button class="k-chip ${STATE.motion === 'off' ? 'is-active' : ''}" data-motion-set="off">Выкл</button>
            </div>
          </div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Режим «Чистая тушь»</div><div style="font-size:12px;color:var(--ink-muted)">Без иллюстраций и сцен</div></div><button class="k-switch ${STATE.pureInk ? 'is-on' : ''}" data-toggle-pure-ink></button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Живой фон</div><div style="font-size:12px;color:var(--ink-muted)">Ленты туши и листочки</div></div><button class="k-switch ${STATE.fxOn ? 'is-on' : ''}" data-fx-toggle></button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Цитаты</div><div style="font-size:12px;color:var(--ink-muted)">В «точках тишины»</div></div><button class="k-switch ${STATE.showQuotes ? 'is-on' : ''}" data-toggle-quotes></button></div>
          <div class="setting-row is-stack-mob">
            <div><div style="font-weight:600;font-size:14px">Подача арта на телефоне</div><div style="font-size:12px;color:var(--ink-muted)">Режим отображения сцен в мобильной PWA-версии</div></div>
            <div class="chip-row">
              <button class="k-chip ${STATE.mobArt === 'banner' ? 'is-active' : ''}" data-mob-art-set="banner">Витрина-шапка</button>
              <button class="k-chip ${STATE.mobArt === 'backdrop' ? 'is-active' : ''}" data-mob-art-set="backdrop">Дышащий фон</button>
            </div>
          </div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Мини-плеер секундомера (телефон)</div><div style="font-size:12px;color:var(--ink-muted)">Полоска хода таймера над нижней панелью вне «Пути»</div></div><button class="k-switch ${STATE.showMobMiniPlayer ? 'is-on' : ''}" data-toggle-mob-mini></button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">О системе</div><div style="font-size:12px;color:var(--ink-muted)">Памятка «Как устроен Путь»</div></div><button class="k-btn k-btn-ghost k-btn-xs" data-open-guide>Открыть</button></div>
        </div>

        <div class="v-surface">
          <div class="eyebrow" style="margin-bottom:8px"><span class="eyebrow-slash"></span><span>2. Сохранность пути</span></div>
          ${STATE.backupDaysAgo >= 30 ? `<div class="k-alert is-gold" style="margin-bottom:10px">Последний бэкап: <strong>${STATE.backupDaysAgo} дн. назад</strong>.</div>` : `<div class="k-alert is-ink" style="margin-bottom:10px">Копия сохранена сегодня.</div>`}
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="k-btn k-btn-primary k-btn-sm" data-download-backup>Скачать JSON</button><button class="k-btn k-btn-ghost k-btn-sm" data-open-modal="restore">Восстановить…</button></div>
        </div>

        <div class="v-surface">
          <div class="eyebrow" style="margin-bottom:8px"><span class="eyebrow-slash"></span><span>3. Аккаунт и безопасность</span></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Google</div><div style="font-size:12px;color:var(--ink-muted)">warrior@example.com</div></div><span class="badge-tag">Подключено</span></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:14px">Резервный ключ</div><div style="font-size:12px;color:var(--ink-muted)">Восстановление без SMTP</div></div><button class="k-btn k-btn-ghost k-btn-xs" data-show-auth-key>Перевыпустить</button></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:10px"><button class="k-btn k-btn-ghost k-btn-xs" data-toast-demo="Выход на всех устройствах выполнен">Выйти везде</button><button class="k-btn k-btn-danger k-btn-xs" data-open-modal="deleteAccount">Удалить аккаунт</button></div>
        </div>
      </div>
    `;
  }

  function renderAuthScreen() {
    if (STATE.authView === 'backup-key') {
      return `<div class="auth-stage scene-enter"><div class="v-surface"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Одноразовый показ ключа</span></div><h1 class="page-h1">Резервный ключ</h1><p style="font-size:13px;color:var(--ink-charcoal);margin:8px 0 12px">Сохраните ключ — он заменяет сброс пароля по почте.</p><div class="backup-key-box">WARR-9K4M-7Q2X-R8T5-L3NP</div><div style="margin-top:10px"><button class="k-btn k-btn-ghost k-btn-sm" data-toast-demo="Ключ скопирован">Скопировать ключ</button></div><label style="display:flex;align-items:center;gap:8px;margin:14px 0;font-size:13px;font-weight:600;cursor:pointer"><input type="checkbox" style="accent-color:var(--crimson)" /> Я сохранил ключ</label><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="k-btn k-btn-primary" data-mode-set="normal">Войти на Путь</button><button class="k-btn k-btn-ghost" data-auth-view="login">Назад</button></div></div></div>`;
    }
    return `<div class="auth-stage scene-enter"><div class="v-surface"><div style="display:flex;align-items:center;gap:11px;margin-bottom:14px"><span class="hanko">道</span><div><div style="font-family:var(--font-display);font-size:26px;font-weight:700;line-height:1">Путь воина</div><div style="font-size:10.5px;letter-spacing:0.15em;text-transform:uppercase;color:var(--ink-muted)">Личный трекер пути</div></div></div><button class="k-btn k-btn-primary" style="width:100%" data-mode-set="normal">${ICONS.google} Войти через Google</button><div style="display:flex;align-items:center;gap:10px;margin:14px 0;font-size:11px;color:var(--ink-muted);text-transform:uppercase"><span style="flex:1;height:1px;background:var(--ink-line)"></span>или по почте<span style="flex:1;height:1px;background:var(--ink-line)"></span></div><div class="subtabs" style="margin-bottom:12px;grid-template-columns:1fr 1fr"><button class="subtab-btn ${STATE.authView === 'login' ? 'is-active' : ''}" data-auth-view="login">Вход</button><button class="subtab-btn ${STATE.authView === 'register' ? 'is-active' : ''}" data-auth-view="register">Регистрация</button></div><div style="display:flex;flex-direction:column;gap:11px"><div class="field"><label class="field-label">Email</label><input class="k-input" type="email" placeholder="musashi@example.com" /></div><div class="field"><label class="field-label">Пароль</label><input class="k-input" type="password" placeholder="Минимум 8 символов" /></div><button class="k-btn k-btn-crimson" data-auth-view="backup-key">${STATE.authView === 'register' ? 'Создать аккаунт → ключ' : 'Войти'}</button><button class="k-btn k-btn-ghost k-btn-sm" data-auth-view="backup-key">Забыли пароль? (по ключу)</button></div></div></div>`;
  }

  function renderUiKitShowcase() {
    return `<div class="stage-col scene-enter"><div class="v-surface"><div class="eyebrow"><span class="eyebrow-slash"></span><span>Утверждённый UI-кит «Путь воина»</span></div><h1 class="page-h1">Элементы интерфейса</h1></div><div class="v-surface"><div class="eyebrow" style="margin-bottom:10px"><span class="eyebrow-slash"></span><span>Спокойные кнопки и печати</span></div><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button class="k-btn k-btn-primary">${ICONS.play} Главная</button><button class="k-btn k-btn-crimson">${ICONS.sword} Победа</button><button class="k-btn k-btn-gold">文 240 Мон</button><button class="k-btn">Обычная</button><button class="k-btn k-btn-ghost">Вторичная</button><button class="k-btn k-btn-danger">Опасная</button><span class="hanko hanko-sm">道</span><span class="hanko hanko-sm">完</span><span class="hanko hanko-sm">勝</span><span class="hanko hanko-sm">茶</span></div></div><div class="v-surface"><div class="eyebrow" style="margin-bottom:10px"><span class="eyebrow-slash"></span><span>Поля и контролы</span></div><div style="display:flex;flex-direction:column;gap:10px"><div class="field"><label class="field-label">Ремесло</label><input class="k-input" value="Программирование" /></div><div class="field"><label class="field-label">Стихия</label><select class="k-select">${ELEMENTS.map(e => `<option>${e.kanji} ${e.name}</option>`).join('')}</select></div><div class="k-alert">Предупреждение таймера на 4:00</div><div class="k-alert is-gold">Порог «Глубокий фокус» (≥ 2 ч)</div></div></div><div><button class="k-btn k-btn-ghost" data-mode-set="normal">← Вернуться</button></div></div>`;
  }

  /* ==========================================================================
     MODALS (Bottom Sheet on 390px, Centered on Desktop) & MORE SHEET
     ========================================================================== */
  function renderModal() {
    const host = document.getElementById('modalHost');
    if (!STATE.modal) { host.classList.remove('is-open'); host.setAttribute('aria-hidden', 'true'); host.innerHTML = ''; return; }
    const { type, payload } = STATE.modal;
    let bodyHtml = '';

    if (type === 'manual') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>Окно 2 дня назад</span></div><h2 class="section-h2">Записать Практику</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="manual" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Ремесло</label><select class="k-select" name="craftId">${STATE.crafts.filter(c => !c.archived).map(c => `<option value="${c.id}">${getElement(c.elementId).kanji} ${esc(c.name)}</option>`).join('')}</select></div><div class="field"><label class="field-label">Дата</label><div class="chip-row"><label class="k-chip is-active"><input type="radio" name="day" value="Сегодня · 28 ноя" checked style="display:none"/>Сегодня</label><label class="k-chip"><input type="radio" name="day" value="Вчера · 27 ноя" style="display:none"/>Вчера</label><label class="k-chip"><input type="radio" name="day" value="Позавчера · 26 ноя" style="display:none"/>Позавчера</label></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label class="field-label">Часы</label><input class="k-input tnum" type="number" name="hours" min="0" max="12" value="1" /></div><div class="field"><label class="field-label">Минуты</label><input class="k-input tnum" type="number" name="minutes" min="0" max="59" value="15" /></div></div><div class="field"><label class="field-label">Заметка</label><textarea class="k-textarea" name="note" placeholder="Коротко о практике…"></textarea></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Записать</button></div></form>`;
    } else if (type === 'craft') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>Пять колец</span></div><h2 class="section-h2">Новое Ремесло</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="craft" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Название</label><input class="k-input" name="name" required placeholder="Каллиграфия, Шахматы, Бег…" /></div><div class="field"><label class="field-label">Стихия</label><select class="k-select" name="elementId">${ELEMENTS.map(el => `<option value="${el.id}">${el.kanji} ${el.name} — ${el.desc}</option>`).join('')}</select></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Создать</button></div></form>`;
    } else if (type === 'duel') {
      const preTitle = (payload && payload.title) || '', preMon = (payload && payload.monReward) || 300;
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>${payload && payload.revenge ? 'Реванш' : 'Мин. 2 этапа'}</span></div><h2 class="section-h2">${payload && payload.revenge ? 'Объявить Реванш' : 'Новый Поединок'}</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="duel" style="display:flex;flex-direction:column;gap:11px"><div class="field"><label class="field-label">Название</label><input class="k-input" name="title" required value="${esc(preTitle)}" placeholder="Крупная цель…" /></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="field"><label class="field-label">Ремесло</label><select class="k-select" name="craftId"><option value="">Без Ремесла</option>${STATE.crafts.filter(c => !c.archived).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div class="field"><label class="field-label">Срок</label><input class="k-input" name="deadline" value="31 дек" /></div></div><div class="field"><label class="field-label">Награда в Мон</label><div class="chip-row" style="margin-bottom:5px"><button type="button" class="k-chip" data-set-mon="150">150</button><button type="button" class="k-chip is-active" data-set-mon="300">300</button><button type="button" class="k-chip" data-set-mon="600">600</button></div><input class="k-input tnum" type="number" name="monReward" min="0" value="${preMon}" /></div><div class="field"><label class="field-label">Этапы (с новой строки, мин. 2)</label><textarea class="k-textarea" name="stages" required>Первый этап&#10;Финальный результат</textarea></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-crimson">Объявить</button></div></form>`;
    } else if (type === 'mission') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>0 Мон · 完</span></div><h2 class="section-h2">Новая Миссия</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="mission" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Название</label><input class="k-input" name="title" required placeholder="Читать 30 минут в день…" /></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="field"><label class="field-label">Ритм</label><select class="k-select" name="rhythm"><option value="daily">Ежедневная</option><option value="weekly">Еженедельная</option><option value="once">Разовая</option></select></div><div class="field"><label class="field-label">Условие</label><select class="k-select" name="kind"><option value="Часовая">По часам</option><option value="Чек-лист">Чек-лист</option><option value="Ручная отметка">Ручная</option></select></div></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Добавить</button></div></form>`;
    } else if (type === 'note') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>Свиток записей</span></div><h2 class="section-h2">Заметка пути</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="note" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Текст (до 1 500 символов)</label><textarea class="k-textarea" name="note" rows="4" maxlength="1500" required placeholder="Мысль дня…"></textarea></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Вписать</button></div></form>`;
    } else if (type === 'reward') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>Чайная</span></div><h2 class="section-h2">Новая награда</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><div class="k-alert is-gold">Ориентир: <strong>30–60</strong> · <strong>120–240</strong> · <strong>600–1 500 Мон</strong>.</div><form id="modalForm" data-form-type="reward" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Название</label><input class="k-input" name="title" required placeholder="Артбук или вечер отдыха…" /></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="field"><label class="field-label">Цена (Мон)</label><input class="k-input tnum" type="number" name="price" min="1" value="180" required /></div><div class="field"><label class="field-label">Тип</label><select class="k-select" name="kind"><option value="Многоразовая">Многоразовая</option><option value="Многоразовая · 1 раз/нед">С кулдауном</option><option value="Разовая награда">Разовая</option></select></div></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Добавить</button></div></form>`;
    } else if (type === 'danger') {
      const c = getCraft(payload && payload.craftId ? payload.craftId : 'c1');
      const minsLost = Math.round(c.hours.all * 60);
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow" style="color:var(--crimson)"><span class="eyebrow-slash"></span><span>Необратимо</span></div><h2 class="section-h2">Удалить «${esc(c.name)}»?</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><div class="k-alert tnum">Спишется <strong>−${formatElHours(c.hours.all)}</strong> из Ранга и <strong>−${minsLost.toLocaleString('ru-RU')} Мон</strong> (пол в 0). Достижения сохранятся.</div><div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="k-btn k-btn-ghost k-btn-sm" data-close-modal>Отмена</button><button class="k-btn k-btn-sm" data-archive-craft-close="${c.id}">В архив</button><button class="k-btn k-btn-crimson k-btn-sm" data-confirm-delete-craft="${c.id}">Удалить</button></div>`;
    } else if (type === 'restore') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>JSON-бэкап</span></div><h2 class="section-h2">Восстановить?</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><div class="k-alert is-gold">Текущий профиль будет заменён с полным пересчётом Ранга и Мон (7 Ремёсел · 148 Практик).</div><div style="display:flex;gap:8px;justify-content:flex-end"><button class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button class="k-btn k-btn-crimson" data-confirm-restore>Заменить</button></div>`;
    } else if (type === 'deleteAccount') {
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow" style="color:var(--crimson)"><span class="eyebrow-slash"></span><span>Опасная зона</span></div><h2 class="section-h2">Удалить аккаунт?</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><div class="k-alert">Все данные профиля будут безвозвратно удалены.</div><button class="k-btn k-btn-ghost k-btn-sm" data-download-backup>Сначала скачать JSON-бэкап</button><div style="display:flex;gap:8px;justify-content:flex-end"><button class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button class="k-btn k-btn-crimson" data-close-modal data-toast-demo="Демо: удаление отменено">Удалить</button></div>`;
    } else if (type === 'editEntry' && payload) {
      const e = STATE.journal.find(x => x.id === payload.id);
      if (!e) return;
      bodyHtml = `<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="eyebrow"><span class="eyebrow-slash"></span><span>Правка записи</span></div><h2 class="section-h2">${esc(e.title)}</h2></div><button class="k-btn k-btn-ghost k-btn-icon" data-close-modal>${ICONS.close}</button></div><form id="modalForm" data-form-type="editEntry" data-entry-id="${e.id}" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label class="field-label">Комментарий</label><textarea class="k-textarea" name="note">${esc(e.note)}</textarea></div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="k-btn k-btn-ghost" data-close-modal>Отмена</button><button type="submit" class="k-btn k-btn-primary">Сохранить</button></div></form>`;
    }

    host.innerHTML = `<div class="modal-backdrop" data-close-modal></div><div class="modal-panel" role="dialog" aria-modal="true"><div class="sheet-grabber"></div>${bodyHtml}</div>`;
    host.classList.add('is-open');
    host.setAttribute('aria-hidden', 'false');
  }

  function renderMoreSheet() {
    const host = document.getElementById('moreSheetHost');
    if (!STATE.moreSheetOpen || STATE.viewport !== 'mobile') {
      host.classList.remove('is-open'); host.setAttribute('aria-hidden', 'true'); host.innerHTML = ''; return;
    }
    const { current } = getRankInfo();
    host.innerHTML = `
      <div class="modal-backdrop" data-close-more></div>
      <div class="more-sheet">
        <div class="sheet-grabber"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;margin-bottom:4px;border-bottom:1px solid var(--ink-line)">
          <div>
            <div style="font-family:var(--font-display);font-size:21px;font-weight:700">${current.name}</div>
            <div style="font-size:12.5px;color:var(--gold);font-weight:700" class="tnum">文 ${STATE.mon.toLocaleString('ru-RU')} Мон · ${formatHours(getTotalMinutes())}</div>
          </div>
          <button class="k-btn k-btn-ghost k-btn-icon" data-close-more>${ICONS.close}</button>
        </div>
        <button class="rail-item ${STATE.section === 'scroll' ? 'is-active' : ''}" data-nav="scroll"><span><span class="rail-num">05</span>Свиток записей</span><span class="rail-kanji">記</span></button>
        <button class="rail-item ${STATE.section === 'teahouse' ? 'is-active' : ''}" data-nav="teahouse"><span><span class="rail-num">06</span>Чайная</span><span class="rail-kanji">茶</span></button>
        <button class="rail-item ${STATE.section === 'settings' ? 'is-active' : ''}" data-nav="settings"><span><span class="rail-num">07</span>Настройки${STATE.backupDaysAgo >= 30 ? '<span class="backup-dot"></span>' : ''}</span><span class="rail-kanji">調</span></button>
      </div>
    `;
    host.classList.add('is-open');
    host.setAttribute('aria-hidden', 'false');
  }

  /* ==========================================================================
     MAIN RENDER
     ========================================================================== */
  function renderAll() {
    document.body.dataset.viewport = STATE.viewport;
    document.body.dataset.mobArt = STATE.mobArt;
    document.getElementById('stageShell').dataset.motion = STATE.motion;
    document.getElementById('offlineBanner').hidden = !STATE.offline;

    const secObj = SECTIONS.find(s => s.id === STATE.section) || SECTIONS[0];
    const bgEl = document.getElementById('sceneBackdrop');
    bgEl.classList.toggle('is-pure-ink', STATE.pureInk);
    const bgUrl = (STATE.section === 'path' && STATE.customBgUrl) ? STATE.customBgUrl : secObj.bg;
    bgEl.style.backgroundImage = `url('${bgUrl}')`;
    bgEl.style.setProperty('--scene-pos', secObj.bgPos || '72% center');
    bgEl.style.setProperty('--mob-scene-pos', secObj.mobBgPos || '86% bottom');

    const kCanvas = document.getElementById('kineticCanvas');
    kCanvas.classList.toggle('is-off', !STATE.fxOn || STATE.motion !== 'full');
    if (window._resizeKinetic) window._resizeKinetic();

    let sceneHtml = '';
    if (STATE.mode === 'auth') sceneHtml = renderAuthScreen();
    else if (STATE.mode === 'uikit') sceneHtml = renderUiKitShowcase();
    else if (STATE.section === 'path') sceneHtml = renderSectionPath();
    else if (STATE.section === 'challenges') sceneHtml = renderSectionChallenges();
    else if (STATE.section === 'rings') sceneHtml = renderSectionRings();
    else if (STATE.section === 'todos') sceneHtml = renderSectionTodos();
    else if (STATE.section === 'scroll') sceneHtml = renderSectionScroll();
    else if (STATE.section === 'teahouse') sceneHtml = renderSectionTeahouse();
    else sceneHtml = renderSectionSettings();

    const { current } = getRankInfo();
    const sw = STATE.sw;
    const swCraft = getCraft(sw.craftId);
    const swActive = isSwActiveOrAttention();
    const isWarn = sw.seconds >= 14400;
    const showMiniPlayer = STATE.viewport === 'mobile' && STATE.showMobMiniPlayer && STATE.mode !== 'auth' && STATE.section !== 'path' && swActive;

    const desktopCapsuleHtml = (STATE.mode !== 'auth' && STATE.section !== 'path') ? (
      swActive ? `
        <div class="desktop-top-capsule">
          <div class="sw-capsule ${isWarn ? 'is-warn' : ''} tnum">
            <span class="sw-pulse-dot ${sw.running ? 'is-running' : 'is-paused'}"></span>
            <strong>${formatClock(sw.seconds)}</strong>
            <span style="color:var(--ink-muted)">${esc(swCraft.name)}</span>
            ${!sw.running ? `<button class="k-btn k-btn-ghost k-btn-xs" data-sw-action="start">${ICONS.play}</button>` : `<button class="k-btn k-btn-ghost k-btn-xs" data-sw-action="pause">${ICONS.pause}</button>`}
            <button class="k-btn k-btn-crimson k-btn-xs" data-sw-action="finish">${ICONS.stop}</button>
            <button class="k-btn k-btn-ghost k-btn-xs" data-open-modal="manual">${ICONS.plus}</button>
          </div>
        </div>
      ` : `
        <div class="desktop-top-capsule">
          <button class="k-btn k-btn-primary k-btn-sm" data-sw-action="start">${ICONS.play} Практика</button>
          <button class="k-btn k-btn-ghost k-btn-sm" data-open-modal="manual">${ICONS.plus} Вручную</button>
        </div>
      `
    ) : '';

    const mobTopbarHtml = STATE.mode !== 'auth' ? `
      <header class="mob-topbar">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="hanko hanko-sm">${secObj.kanji}</span>
          <strong style="font-family:var(--font-display);font-size:20px">${secObj.id === 'path' ? 'Путь воина' : secObj.label}</strong>
        </div>
        <div class="mob-quick-menu-wrap">
          <button class="k-btn k-btn-ghost k-btn-xs" data-toggle-mob-quick>${ICONS.plus} Практика</button>
          ${STATE.mobQuickOpen ? `
            <div class="mob-quick-popover">
              <button class="mob-quick-opt" data-sw-action="start">${ICONS.play} Начать (${esc(swCraft.name)})</button>
              <button class="mob-quick-opt" data-open-modal="manual">${ICONS.edit} Записать время вручную</button>
            </div>
          ` : ''}
        </div>
      </header>
    ` : '';

    const mobMainTabs = SECTIONS.filter(s => s.mobileMain);
    const isMoreActive = ['scroll', 'teahouse', 'settings'].includes(STATE.section);
    const mobBottomHtml = STATE.mode !== 'auth' ? `
      <div class="mob-bottom-stack">
        ${showMiniPlayer ? `
          <div class="mob-miniplayer ${isWarn ? 'is-warn' : ''}">
            <div class="mob-miniplayer-row tnum">
              <div style="display:flex;align-items:center;gap:7px;min-width:0;cursor:pointer;flex:1" data-toggle-mini-expand>
                <span class="sw-pulse-dot ${sw.running ? 'is-running' : 'is-paused'}"></span>
                <span style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(swCraft.name)}</span>
                <strong style="font-size:13px">${formatClock(sw.seconds)}</strong>
              </div>
              <div style="display:flex;gap:5px;flex-shrink:0">
                ${!sw.running ? `<button class="k-btn k-btn-ghost k-btn-xs" data-sw-action="start">${ICONS.play}</button>` : `<button class="k-btn k-btn-ghost k-btn-xs" data-sw-action="pause">${ICONS.pause}</button>`}
                <button class="k-btn k-btn-crimson k-btn-xs" data-sw-action="finish">${ICONS.stop}</button>
              </div>
            </div>
            ${STATE.mobMiniExpanded ? `
              <div style="display:flex;gap:6px;padding-top:5px;border-top:1px solid var(--ink-line)">
                <button class="k-btn k-btn-ghost k-btn-xs" data-nav="path">Открыть на «Пути»</button>
                <button class="k-btn k-btn-ghost k-btn-xs" data-sw-action="reset">Сбросить</button>
              </div>
            ` : ''}
          </div>
        ` : ''}
        <nav class="mob-bottom-nav" aria-label="Нижняя навигация">
          ${mobMainTabs.map(t => `
            <button class="mob-nav-btn ${STATE.section === t.id ? 'is-active' : ''}" data-nav="${t.id}">
              <span class="mob-nav-kanji">${t.kanji}</span>
              <span>${t.shortLabel}</span>
            </button>
          `).join('')}
          <button class="mob-nav-btn ${isMoreActive || STATE.moreSheetOpen ? 'is-active' : ''}" data-open-more>
            <span class="mob-nav-kanji">茶</span>
            <span>Меню${STATE.backupDaysAgo >= 30 ? '·' : ''}</span>
          </button>
        </nav>
      </div>
    ` : '';

    const isCentered = STATE.section === 'path' || STATE.mode === 'auth';

    document.getElementById('appLayer').innerHTML = `
      <aside class="left-rail" aria-label="Боковая навигация">
        <div class="rail-brand"><span class="hanko">道</span><div><div class="rail-brand-title">Путь воина</div><div class="rail-brand-sub">五輪の道</div></div></div>
        <nav class="rail-nav">
          ${SECTIONS.filter(s => !s.isFooter).map(s => `<button class="rail-item ${STATE.mode !== 'auth' && STATE.mode !== 'uikit' && STATE.section === s.id ? 'is-active' : ''}" data-nav="${s.id}"><span><span class="rail-num">${s.num}</span>${s.label}</span><span class="rail-kanji">${s.kanji}</span></button>`).join('')}
        </nav>
        <div class="rail-footer tnum">
          <div><div class="rail-rank">${current.name}</div><div class="rail-mon"><span style="font-family:var(--font-kanji)">文</span> ${STATE.mon.toLocaleString('ru-RU')} Мон · ${formatHours(getTotalMinutes())}</div></div>
          <button class="rail-settings-btn ${STATE.section === 'settings' ? 'is-active' : ''}" data-nav="settings"><span style="display:inline-flex;align-items:center;gap:8px">${ICONS.settings} Настройки${STATE.backupDaysAgo >= 30 ? '<span class="backup-dot"></span>' : ''}</span><span style="font-family:var(--font-brush);font-size:18px;opacity:0.65">調</span></button>
        </div>
      </aside>

      <div class="main-column">
        ${mobTopbarHtml}
        ${desktopCapsuleHtml}
        <div class="mob-scroll-body">
          <main class="scene-main ${isCentered ? 'is-centered' : ''}">
            ${sceneHtml}
          </main>
        </div>
        ${mobBottomHtml}
      </div>
    `;

    const chBox = document.getElementById('chronicleScrollBox');
    if (chBox) chBox.scrollLeft = chBox.scrollWidth;

    renderModal();
    renderMoreSheet();
    renderProtoDock();
  }

  function renderProtoDock() {
    document.getElementById('protoTray').classList.toggle('is-hidden', !STATE.trayOpen);
    document.getElementById('toggleTrayBtn').textContent = STATE.trayOpen ? 'Стенд ▾' : 'Стенд ▴';

    const isMob = STATE.viewport === 'mobile';
    document.getElementById('mobArtControls').classList.toggle('is-hidden', !isMob);
    document.getElementById('mobSwControls').classList.toggle('is-hidden', !isMob);

    document.querySelectorAll('[data-view-set]').forEach(b => b.classList.toggle('is-on', b.dataset.viewSet === STATE.viewport));
    document.querySelectorAll('[data-mob-art-set]').forEach(b => b.classList.toggle('is-on', b.dataset.mobArtSet === STATE.mobArt));
    document.querySelectorAll('[data-sw-quick]').forEach(b => b.classList.toggle('is-on', (b.dataset.swQuick === 'active') === isSwActiveOrAttention()));
    document.querySelectorAll('[data-mode-set]').forEach(b => b.classList.toggle('is-on', b.dataset.modeSet === STATE.mode));
    document.querySelectorAll('[data-motion-set]').forEach(b => b.classList.toggle('is-on', b.dataset.motionSet === STATE.motion));
    document.querySelectorAll('[data-ink-mode]').forEach(b => b.classList.toggle('is-on', (b.dataset.inkMode === 'pure') === STATE.pureInk));
    document.querySelectorAll('[data-toggle-offline]').forEach(b => b.classList.toggle('is-on', STATE.offline));
    document.querySelectorAll('[data-fx-toggle]').forEach(b => { if (b.classList.contains('proto-chip')) b.classList.toggle('is-on', STATE.fxOn); });
  }

  /* ==========================================================================
     RITUALS, STOPWATCH & EVENTS
     ========================================================================== */
  function showToast(kanji, title, sub) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'k-toast';
    const anim = STATE.motion === 'full' ? 'hanko-anim-full' : (STATE.motion === 'calm' ? 'hanko-anim-calm' : '');
    el.innerHTML = `<span class="hanko hanko-sm ${anim}">${kanji}</span><div><div style="font-weight:700">${esc(title)}</div>${sub ? `<div style="font-size:12px;color:var(--ink-muted);margin-top:2px">${esc(sub)}</div>` : ''}</div>`;
    stack.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s ease'; setTimeout(() => el.remove(), 260); }, 3000);
  }
  function closeCeremony() { const ov = document.getElementById('ceremonyOverlay'); ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); ov.innerHTML = ''; }
  function triggerKatana(title, reward) {
    if (STATE.motion !== 'full') { showToast('勝', `Победа (+${reward} Мон)`, title); return; }
    const ov = document.getElementById('ceremonyOverlay');
    ov.innerHTML = `<svg class="katana-layer" viewBox="0 0 1200 700" preserveAspectRatio="none"><path d="M-40,630 Q540,320 1240,55" stroke="#09090B" stroke-width="22" stroke-linecap="round" fill="none" class="anime-slash-stroke"/><path d="M-20,636 Q555,332 1235,66" stroke="#C1121F" stroke-width="8" stroke-linecap="round" fill="none" class="anime-slash-stroke" style="animation-delay:0.05s"/></svg><div class="ceremony-box scene-enter" style="animation-delay:0.22s"><div class="eyebrow" style="justify-content:center"><span class="eyebrow-slash"></span><span>Победа в Поединке</span></div><h2 style="font-family:var(--font-display);font-size:32px;margin:10px 0 8px;line-height:1.08">${esc(title)}</h2>${!STATE.pureInk ? `<img src="./assets/duel-boulder-ink.png" alt="" style="width:118px;margin:4px auto 8px;display:block"/>` : ''}<div class="badge-tag is-gold tnum" style="font-size:14px;padding:6px 14px;margin:8px 0 14px">文 +${reward} Мон</div><div style="display:flex;justify-content:center"><span class="hanko hanko-lg hanko-anim-full" style="animation-delay:0.5s;opacity:0">勝</span></div><div style="margin-top:14px;font-size:11.5px;color:var(--ink-muted)">Нажмите в любое место или Esc</div></div>`;
    ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false');
  }
  function triggerRankRings(isCombo) {
    if (STATE.motion !== 'full') { showToast('道', 'Новый Ранг пути: Закалённый', `+200 Мон${isCombo ? ' · комбо' : ''}`); return; }
    const ov = document.getElementById('ceremonyOverlay');
    ov.innerHTML = `<div class="ceremony-box scene-enter"><div class="eyebrow" style="justify-content:center"><span class="eyebrow-slash"></span><span>Новый Ранг пути</span></div><div style="position:relative;width:196px;height:196px;margin:10px auto 4px;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 220 220" style="position:absolute;inset:0;width:100%;height:100%"><g class="ring-cw"><circle cx="110" cy="110" r="96" fill="none" stroke="#09090B" stroke-width="5" stroke-dasharray="220 38 60 28"/></g><g class="ring-ccw"><circle cx="110" cy="110" r="78" fill="none" stroke="#A98336" stroke-width="2.5" stroke-dasharray="140 24 45 24"/><circle cx="110" cy="110" r="66" fill="none" stroke="#C1121F" stroke-width="1.2" stroke-dasharray="12 10"/></g></svg><div style="text-align:center;z-index:2"><div style="font-family:var(--font-brush);font-size:44px;line-height:1">鍛錬</div><div style="font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:var(--ink-muted);margin-top:5px">250 часов</div></div></div><h2 style="font-family:var(--font-display);font-size:32px;margin:2px 0 4px">ЗАКАЛЁННЫЙ</h2><div class="badge-tag is-gold tnum" style="font-size:13px;padding:5px 14px;margin:8px 0 12px">文 +200 Мон</div><div style="display:flex;justify-content:center"><span class="hanko hanko-anim-full" style="animation-delay:0.55s;opacity:0">道</span></div>${isCombo ? `<div style="margin-top:12px;padding:10px 12px;border-top:1px solid var(--ink-line-strong);text-align:left;font-size:12px"><div>• <strong>Поединок:</strong> +300 Мон · <strong>Веха:</strong> +150 Мон</div></div>` : ''}<div style="margin-top:12px;font-size:11.5px;color:var(--ink-muted)">Нажмите в любое место или Esc</div></div>`;
    ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false');
  }

  function startSw() {
    if (swHandle) return;
    swHandle = setInterval(() => {
      if (!STATE.sw.running) return;
      STATE.sw.seconds += 1;
      if (STATE.sw.seconds >= 18000) { STATE.sw.seconds = 18000; STATE.sw.running = false; STATE.sw.finishMode = true; STATE.sw.trimMinutes = 300; clearInterval(swHandle); swHandle = null; }
      renderAll();
    }, 1000);
  }
  function stopSw() { if (swHandle) { clearInterval(swHandle); swHandle = null; } }

  function navigateTo(secId) {
    if (STATE.mode === 'auth' || STATE.mode === 'uikit') STATE.mode = 'normal';
    STATE.section = secId;
    STATE.moreSheetOpen = false;
    STATE.mobQuickOpen = false;
    renderAll();
    const scrollEl = document.querySelector('.mob-scroll-body');
    if (scrollEl) scrollEl.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.addEventListener('click', (e) => {
    const t = e.target;

    const navBtn = t.closest('[data-nav]');
    if (navBtn) { navigateTo(navBtn.dataset.nav); return; }

    const vpBtn = t.closest('[data-view-set]');
    if (vpBtn) { STATE.viewport = vpBtn.dataset.viewSet; STATE.moreSheetOpen = false; STATE.mobQuickOpen = false; renderAll(); return; }

    const artBtn = t.closest('[data-mob-art-set]');
    if (artBtn) { STATE.mobArt = artBtn.dataset.mobArtSet; renderAll(); return; }

    const swQuick = t.closest('[data-sw-quick]');
    if (swQuick) {
      stopSw();
      if (swQuick.dataset.swQuick === 'idle') { STATE.sw.seconds = 0; STATE.sw.running = false; STATE.sw.paused = false; STATE.sw.finishMode = false; }
      else { STATE.sw.seconds = 1642; STATE.sw.running = false; STATE.sw.paused = true; STATE.sw.finishMode = false; }
      renderAll(); return;
    }

    if (t.closest('#toggleTrayBtn')) { STATE.trayOpen = !STATE.trayOpen; renderProtoDock(); return; }

    const modeBtn = t.closest('[data-mode-set]');
    if (modeBtn) { STATE.mode = modeBtn.dataset.modeSet; if (STATE.mode === 'onboarding') { STATE.section = 'path'; STATE.onboardingStep = 'guide'; } STATE.trayOpen = false; STATE.moreSheetOpen = false; renderAll(); return; }
    if (t.closest('[data-onboard-next]')) { STATE.onboardingStep = 'first-craft'; renderAll(); return; }
    if (t.closest('[data-onboard-back]')) { STATE.onboardingStep = 'guide'; renderAll(); return; }
    if (t.closest('[data-open-guide]')) { STATE.mode = 'onboarding'; STATE.onboardingStep = 'guide'; STATE.section = 'path'; renderAll(); return; }

    const authBtn = t.closest('[data-auth-view]');
    if (authBtn) { STATE.authView = authBtn.dataset.authView; renderAll(); return; }
    if (t.closest('[data-show-auth-key]')) { STATE.mode = 'auth'; STATE.authView = 'backup-key'; renderAll(); return; }

    if (t.closest('[data-toggle-offline]')) { STATE.offline = !STATE.offline; renderAll(); return; }
    const motionBtn = t.closest('[data-motion-set]');
    if (motionBtn) { STATE.motion = motionBtn.dataset.motionSet; renderAll(); return; }
    const inkBtn = t.closest('[data-ink-mode]');
    if (inkBtn) { STATE.pureInk = inkBtn.dataset.inkMode === 'pure'; renderAll(); return; }
    if (t.closest('[data-toggle-pure-ink]')) { STATE.pureInk = !STATE.pureInk; renderAll(); return; }
    if (t.closest('[data-fx-toggle]')) { STATE.fxOn = !STATE.fxOn; renderAll(); return; }
    if (t.closest('[data-toggle-quotes]')) { STATE.showQuotes = !STATE.showQuotes; renderAll(); return; }
    if (t.closest('[data-toggle-mob-mini]')) { STATE.showMobMiniPlayer = !STATE.showMobMiniPlayer; renderAll(); return; }

    if (t.closest('[data-open-more]')) { STATE.moreSheetOpen = true; STATE.mobQuickOpen = false; renderMoreSheet(); return; }
    if (t.closest('[data-close-more]')) { STATE.moreSheetOpen = false; renderMoreSheet(); return; }
    if (t.closest('[data-toggle-mob-quick]')) { STATE.mobQuickOpen = !STATE.mobQuickOpen; renderAll(); return; }
    if (t.closest('[data-toggle-mini-expand]')) { STATE.mobMiniExpanded = !STATE.mobMiniExpanded; renderAll(); return; }
    if (t.closest('[data-toggle-scroll-mob-filters]')) { STATE.scrollMobileFiltersOpen = !STATE.scrollMobileFiltersOpen; renderAll(); return; }

    const openModalBtn = t.closest('[data-open-modal]');
    if (openModalBtn) { STATE.mobQuickOpen = false; STATE.trayOpen = false; STATE.modal = { type: openModalBtn.dataset.openModal }; renderModal(); renderProtoDock(); return; }
    if (t.closest('[data-close-modal]')) { STATE.modal = null; renderModal(); return; }

    const dangerCraftBtn = t.closest('[data-open-danger-craft]');
    if (dangerCraftBtn) { STATE.modal = { type: 'danger', payload: { craftId: dangerCraftBtn.dataset.openDangerCraft } }; renderModal(); return; }

    const monPreset = t.closest('[data-set-mon]');
    if (monPreset) {
      const inp = document.querySelector('#modalForm input[name="monReward"]');
      if (inp) inp.value = monPreset.dataset.setMon;
      monPreset.parentElement.querySelectorAll('.k-chip').forEach(c => c.classList.remove('is-active'));
      monPreset.classList.add('is-active'); return;
    }

    const radioChip = t.closest('label.k-chip');
    if (radioChip && radioChip.querySelector('input[type="radio"]')) {
      radioChip.parentElement.querySelectorAll('label.k-chip').forEach(l => l.classList.remove('is-active'));
      radioChip.classList.add('is-active');
      radioChip.querySelector('input[type="radio"]').checked = true; return;
    }

    const swJump = t.closest('[data-sw-jump]');
    if (swJump) {
      const sec = Number(swJump.dataset.swJump); stopSw();
      STATE.sw.seconds = sec; STATE.sw.running = false; STATE.sw.paused = sec > 0 && sec < 18000;
      STATE.sw.shortWarning = sec > 0 && sec < 60; STATE.sw.finishMode = sec >= 18000; STATE.sw.trimMinutes = Math.max(1, Math.floor(sec / 60));
      renderAll(); return;
    }

    const swAct = t.closest('[data-sw-action]');
    if (swAct) {
      const act = swAct.dataset.swAction, sw = STATE.sw; STATE.mobQuickOpen = false;
      if (act === 'start') { sw.running = true; sw.paused = false; sw.shortWarning = false; sw.finishMode = false; startSw(); }
      else if (act === 'pause') { sw.running = false; sw.paused = true; stopSw(); }
      else if (act === 'finish') {
        sw.running = false; sw.paused = true; stopSw(); STATE.section = 'path'; STATE.mode = 'normal';
        if (sw.seconds < 60) { sw.shortWarning = true; sw.finishMode = false; }
        else { sw.shortWarning = false; sw.finishMode = true; sw.trimMinutes = Math.floor(sw.seconds / 60); }
      } else if (act === 'cancel-finish') { sw.finishMode = false; }
      else if (act === 'confirm-save') {
        const mins = Math.max(1, sw.trimMinutes), c = getCraft(sw.craftId);
        c.hours.all = Number((c.hours.all + mins / 60).toFixed(2)); c.hours.m30 = Number((c.hours.m30 + mins / 60).toFixed(2)); c.hours.d7 = Number((c.hours.d7 + mins / 60).toFixed(2));
        STATE.mon += mins;
        STATE.journal.unshift({ id: Date.now(), dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: 'обновлено', type: 'practice', elementId: c.elementId, craftId: c.id, minutes: mins, title: `${c.name} · ${mins >= 60 ? formatHours(mins) : mins + ' мин'}`, meta: `Секундомер · +${mins} Мон`, note: sw.note.trim() });
        sw.seconds = 0; sw.running = false; sw.paused = false; sw.finishMode = false; sw.note = '';
        showToast('道', 'Практика записана', `${c.name} · +${mins} Мон`);
      } else if (act === 'reset') { sw.running = false; sw.paused = false; sw.seconds = 0; sw.shortWarning = false; sw.finishMode = false; stopSw(); }
      renderAll(); return;
    }

    const qsCraft = t.closest('[data-quick-start-craft]');
    if (qsCraft) { STATE.sw.craftId = qsCraft.dataset.quickStartCraft; STATE.sw.running = true; STATE.sw.paused = false; STATE.sw.finishMode = false; startSw(); showToast('道', 'Секундомер запущен', getCraft(STATE.sw.craftId).name); renderAll(); return; }

    const selDuel = t.closest('[data-select-duel]');
    if (selDuel) { STATE.activeDuelId = Number(selDuel.dataset.selectDuel); renderAll(); return; }

    const stClick = t.closest('[data-duel-stage]');
    if (stClick) {
      const [dId, sId] = stClick.dataset.duelStage.split(':').map(Number);
      const d = STATE.duels.find(x => x.id === dId);
      if (d && !d.won) {
        const st = d.stages.find(x => x.id === sId);
        if (st) { st.done = !st.done; const linked = STATE.todos.find(x => x.duelStageId === sId); if (linked) linked.done = st.done; }
        renderAll();
      }
      return;
    }
    const pushTodo = t.closest('[data-push-stage-todo]');
    if (pushTodo) {
      const [dId, sId] = pushTodo.dataset.pushStageTodo.split(':').map(Number);
      const d = STATE.duels.find(x => x.id === dId), st = d && d.stages.find(x => x.id === sId);
      if (st) { STATE.todos.unshift({ id: Date.now(), text: st.text, important: false, due: 'Сегодня', tag: 'Поединок', craftId: d.craftId, duelStageId: st.id, linkLabel: 'Этап Поединка', done: st.done }); showToast('事', 'Вынесено в Список дел', 'Двусторонняя связь включена'); renderAll(); }
      return;
    }
    const ovBtn = t.closest('[data-toggle-overdue]');
    if (ovBtn) { const d = STATE.duels.find(x => x.id === Number(ovBtn.dataset.toggleOverdue)); if (d) { d.overdue = !d.overdue; renderAll(); } return; }
    const extBtn = t.closest('[data-duel-extend]');
    if (extBtn) { const d = STATE.duels.find(x => x.id === Number(extBtn.dataset.duelExtend)); if (d) { d.overdue = false; d.deadline = '25 дек'; showToast('決', 'Срок продлён', d.title); renderAll(); } return; }
    const loseBtn = t.closest('[data-duel-lose]');
    if (loseBtn) { const idx = STATE.duels.findIndex(x => x.id === Number(loseBtn.dataset.duelLose)); if (idx >= 0) { const [d] = STATE.duels.splice(idx, 1); STATE.duelRecord.losses += 1; STATE.archivedDuels.unshift({ id: d.id, title: d.title, craftId: d.craftId, outcome: 'Поражение', monReward: d.monReward, date: 'Сегодня' }); STATE.activeDuelId = STATE.duels[0] ? STATE.duels[0].id : null; showToast('決', 'Поражение вписано', 'Доступен Реванш в архиве'); renderAll(); } return; }
    const retBtn = t.closest('[data-duel-retreat]');
    if (retBtn) { const idx = STATE.duels.findIndex(x => x.id === Number(retBtn.dataset.duelRetreat)); if (idx >= 0) { const [d] = STATE.duels.splice(idx, 1); STATE.duelRecord.retreats += 1; STATE.archivedDuels.unshift({ id: d.id, title: d.title, craftId: d.craftId, outcome: 'Отступление', monReward: d.monReward, date: 'Сегодня' }); STATE.activeDuelId = STATE.duels[0] ? STATE.duels[0].id : null; showToast('決', 'Отступление зафиксировано', ''); renderAll(); } return; }
    const winBtn = t.closest('[data-duel-win]');
    if (winBtn) { const d = STATE.duels.find(x => x.id === Number(winBtn.dataset.duelWin)); if (d && !d.won) { d.won = true; STATE.duelRecord.wins += 1; STATE.mon += d.monReward; STATE.journal.unshift({ id: Date.now(), dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: 'обновлено', type: 'milestone', elementId: getCraft(d.craftId).elementId, craftId: d.craftId, minutes: 0, title: `Победа: «${d.title}»`, meta: `+${d.monReward} Мон · 勝`, note: '' }); renderAll(); triggerKatana(d.title, d.monReward); } return; }
    const resetDuel = t.closest('[data-duel-reset]');
    if (resetDuel) { const d = STATE.duels.find(x => x.id === Number(resetDuel.dataset.duelReset)); if (d) { d.won = false; d.stages[d.stages.length - 1].done = false; renderAll(); } return; }
    const revBtn = t.closest('[data-revenge]');
    if (revBtn) { const ad = STATE.archivedDuels.find(x => x.id === Number(revBtn.dataset.revenge)); if (ad) { STATE.modal = { type: 'duel', payload: { revenge: true, title: ad.title, monReward: ad.monReward } }; renderModal(); } return; }

    const mDone = t.closest('[data-mission-done]');
    if (mDone) { const m = STATE.missions.find(x => x.id === Number(mDone.dataset.missionDone)); if (m && !m.done) { m.done = true; STATE.justDoneMissionId = m.id; STATE.journal.unshift({ id: Date.now(), dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: 'обновлено', type: 'milestone', elementId: m.craftId ? getCraft(m.craftId).elementId : null, craftId: m.craftId, minutes: 0, title: `Миссия выполнена: ${m.title}`, meta: 'Оттиск 完', note: '' }); renderAll(); showToast('完', 'Миссия выполнена', m.title); } return; }

    const rTab = t.closest('[data-rings-tab]');
    if (rTab) { STATE.ringsTab = rTab.dataset.ringsTab; renderAll(); return; }
    const pBtn = t.closest('[data-period]');
    if (pBtn) { STATE.radarPeriod = pBtn.dataset.period; renderAll(); return; }
    const editEl = t.closest('[data-edit-el]');
    if (editEl) { STATE.editingElementId = editEl.dataset.editEl; renderAll(); return; }
    const archC = t.closest('[data-archive-craft]');
    if (archC) { const c = getCraft(archC.dataset.archiveCraft); if (c) { c.archived = true; showToast('五', 'Ремесло в архиве', c.name); renderAll(); } return; }
    const archClose = t.closest('[data-archive-craft-close]');
    if (archClose) { const c = getCraft(archClose.dataset.archiveCraftClose); if (c) { c.archived = true; STATE.modal = null; showToast('五', 'Ремесло в архиве', c.name); renderAll(); } return; }
    const unarchC = t.closest('[data-unarchive-craft]');
    if (unarchC) { const c = getCraft(unarchC.dataset.unarchiveCraft); if (c) { c.archived = false; renderAll(); } return; }
    const delC = t.closest('[data-confirm-delete-craft]');
    if (delC) { const idx = STATE.crafts.findIndex(c => c.id === delC.dataset.confirmDeleteCraft); if (idx >= 0 && STATE.crafts.filter(c => !c.archived).length > 1) { const [removed] = STATE.crafts.splice(idx, 1); STATE.mon = Math.max(0, STATE.mon - Math.round(removed.hours.all * 60)); STATE.modal = null; showToast('五', 'Ремесло удалено', 'Прогресс пересчитан'); renderAll(); } else { STATE.modal = null; renderModal(); } return; }

    const hmCell = t.closest('[data-hm-iso]');
    if (hmCell) { STATE.inspectedDay = STATE.chronicle.find(d => d.iso === hmCell.dataset.hmIso); renderAll(); return; }
    const jumpDay = t.closest('[data-jump-day]');
    if (jumpDay) { STATE.scrollDateFilter = jumpDay.dataset.jumpDay; STATE.scrollType = 'all'; navigateTo('scroll'); return; }

    const flip = t.closest('[data-flip]');
    if (flip) { const id = flip.dataset.flip; if (STATE.flipped.has(id)) STATE.flipped.delete(id); else STATE.flipped.add(id); flip.classList.toggle('is-flipped', STATE.flipped.has(id)); return; }

    if (t.closest('[data-toggle-todo-expand]')) { STATE.todoExpandForm = !STATE.todoExpandForm; renderAll(); return; }
    const tfBtn = t.closest('[data-todo-filter]');
    if (tfBtn) { STATE.todoFilter = tfBtn.dataset.todoFilter; renderAll(); return; }
    const ttBtn = t.closest('[data-todo-tag]');
    if (ttBtn) { STATE.todoTag = ttBtn.dataset.todoTag; renderAll(); return; }
    const togTodo = t.closest('[data-toggle-todo]');
    if (togTodo) { const item = STATE.todos.find(x => x.id === Number(togTodo.dataset.toggleTodo)); if (item) { item.done = !item.done; if (item.duelStageId) STATE.duels.forEach(d => { const st = d.stages.find(s => s.id === item.duelStageId); if (st && !d.won) st.done = item.done; }); renderAll(); } return; }

    const stType = t.closest('[data-scroll-type]');
    if (stType) { STATE.scrollType = stType.dataset.scrollType; renderAll(); return; }
    if (t.closest('[data-clear-scroll-date]')) { STATE.scrollDateFilter = null; renderAll(); return; }
    const editEnt = t.closest('[data-edit-entry]');
    if (editEnt) { STATE.modal = { type: 'editEntry', payload: { id: Number(editEnt.dataset.editEntry) } }; renderModal(); return; }

    const buyTea = t.closest('[data-buy-tea]');
    if (buyTea) { const item = STATE.teahouse.find(x => x.id === Number(buyTea.dataset.buyTea)); if (item && STATE.mon >= item.price && item.cooldownDaysLeft === 0) { STATE.mon -= item.price; item.redeemedCount += 1; STATE.justBoughtTeaId = item.id; STATE.teaHistory.unshift({ title: item.title, price: item.price, date: 'Сегодня' }); if (item.once) STATE.teahouse = STATE.teahouse.filter(x => x.id !== item.id); renderAll(); showToast('茶', 'Чаша в Чайной', `−${item.price} Мон`); } return; }
    if (t.closest('[data-seed-tea]')) { STATE.mode = 'normal'; showToast('茶', 'Добавлены 3 примера', ''); renderAll(); return; }

    if (t.closest('[data-download-backup]')) { STATE.backupDaysAgo = 0; showToast('道', 'JSON-бэкап скачан', ''); renderAll(); return; }
    if (t.closest('[data-confirm-restore]')) { STATE.modal = null; showToast('道', 'Прогресс восстановлен', ''); renderAll(); return; }

    const trig = t.closest('[data-trigger]');
    if (trig) { const k = trig.dataset.trigger; if (k === 'hanko') showToast('完', 'Оттиск алой печати ханко', ''); else if (k === 'katana') triggerKatana(STATE.duels[0].title, STATE.duels[0].monReward); else if (k === 'enso') triggerRankRings(false); else if (k === 'combo') triggerRankRings(true); return; }
    const demoToast = t.closest('[data-toast-demo]');
    if (demoToast) { showToast('道', demoToast.dataset.toastDemo, ''); return; }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-sw-craft]')) { STATE.sw.craftId = e.target.value; renderAll(); }
    else if (e.target.matches('[data-scroll-el]')) { STATE.scrollElement = e.target.value; renderAll(); }
    else if (e.target.matches('[data-save-el-desc]')) { const el = getElement(e.target.dataset.saveElDesc); if (el && e.target.value.trim()) el.desc = e.target.value.trim(); STATE.editingElementId = null; renderAll(); }
  });

  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-sw-trim]')) { STATE.sw.trimMinutes = Number(e.target.value); renderAll(); }
    else if (e.target.matches('[data-sw-note]')) { STATE.sw.note = e.target.value; }
    else if (e.target.matches('[data-scroll-search]')) { STATE.scrollSearch = e.target.value; const pos = e.target.selectionStart; renderAll(); const el = document.querySelector('[data-scroll-search]'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'quickTodoForm') {
      e.preventDefault(); const fd = new FormData(e.target), text = (fd.get('text') || '').toString().trim(); if (!text) return;
      const craftId = (fd.get('craftId') || '').toString() || null;
      STATE.todos.unshift({ id: Date.now(), text, important: fd.get('important') === 'on', due: (fd.get('due') || '').toString(), tag: (fd.get('tag') || '').toString().trim(), craftId, duelStageId: null, linkLabel: craftId ? `Ремесло: ${getCraft(craftId).name}` : null, done: false });
      renderAll(); return;
    }
    if (e.target.id === 'onboardCraftForm') {
      e.preventDefault(); const fd = new FormData(e.target), name = (fd.get('name') || '').toString().trim(); if (!name) return;
      const nc = { id: 'c_' + Date.now(), elementId: (fd.get('elementId') || 'earth').toString(), name, hours: { all: 0, m30: 0, d7: 0 }, archived: false };
      STATE.crafts.unshift(nc); STATE.sw.craftId = nc.id; STATE.sw.seconds = 0; STATE.sw.paused = false; STATE.sw.running = false; STATE.mode = 'normal'; STATE.section = 'path';
      showToast('五', 'Первое Ремесло создано', name); renderAll(); return;
    }
    if (e.target.id === 'modalForm') {
      e.preventDefault(); const type = e.target.dataset.formType, fd = new FormData(e.target);
      if (type === 'manual') {
        const c = getCraft(fd.get('craftId')), mins = Math.min(720, Math.max(1, Number(fd.get('hours')) * 60 + Number(fd.get('minutes'))));
        c.hours.all = Number((c.hours.all + mins / 60).toFixed(2)); c.hours.m30 = Number((c.hours.m30 + mins / 60).toFixed(2)); c.hours.d7 = Number((c.hours.d7 + mins / 60).toFixed(2));
        STATE.mon += mins;
        STATE.journal.unshift({ id: Date.now(), dayIso: '2026-11-28', dayLabel: fd.get('day') || 'Сегодня · 28 ноя', dayHours: 'обновлено', type: 'practice', elementId: c.elementId, craftId: c.id, minutes: mins, title: `${c.name} · ${formatHours(mins)}`, meta: `Вручную · +${mins} Мон`, note: (fd.get('note') || '').toString().trim() });
        showToast('道', 'Практика записана', `+${mins} Мон`);
      } else if (type === 'craft') {
        const name = (fd.get('name') || '').toString().trim(); if (name) { STATE.crafts.push({ id: 'c_' + Date.now(), elementId: fd.get('elementId') || 'earth', name, hours: { all: 0, m30: 0, d7: 0 }, archived: false }); showToast('五', 'Ремесло добавлено', name); }
      } else if (type === 'duel') {
        if (STATE.duels.length >= 3) showToast('決', 'Лимит 3 Поединка', '');
        else { const lines = (fd.get('stages') || '').toString().split('\n').map(s => s.trim()).filter(Boolean); const stages = (lines.length >= 2 ? lines : ['Этап 1', 'Этап 2']).map((txt, i) => ({ id: Date.now() + i, text: txt, done: false })); const nd = { id: Date.now(), title: (fd.get('title') || 'Поединок').toString().trim(), craftId: fd.get('craftId') || null, monReward: Math.max(0, Number(fd.get('monReward')) || 0), deadline: (fd.get('deadline') || '31 дек').toString(), overdue: false, won: false, stages }; STATE.duels.push(nd); STATE.activeDuelId = nd.id; STATE.section = 'challenges'; STATE.mode = 'normal'; showToast('決', 'Поединок объявлен', nd.title); }
      } else if (type === 'mission') {
        STATE.missions.unshift({ id: Date.now(), rhythm: fd.get('rhythm') || 'once', title: (fd.get('title') || '').toString().trim(), kind: fd.get('kind') || 'Ручная', craftId: null, progressText: 'Новая', pct: 0, done: false }); STATE.section = 'challenges'; STATE.mode = 'normal'; showToast('完', 'Миссия добавлена', '');
      } else if (type === 'note') {
        const note = (fd.get('note') || '').toString().trim(); if (note) { STATE.journal.unshift({ id: Date.now(), dayIso: '2026-11-28', dayLabel: 'Сегодня · 28 ноя', dayHours: 'обновлено', type: 'note', elementId: null, craftId: null, minutes: 0, title: 'Заметка пути', meta: 'Только что', note }); STATE.section = 'scroll'; STATE.mode = 'normal'; showToast('記', 'Заметка вписана', ''); }
      } else if (type === 'reward') {
        STATE.teahouse.unshift({ id: Date.now(), title: (fd.get('title') || '').toString().trim(), price: Math.max(1, Number(fd.get('price')) || 100), kind: fd.get('kind') || 'Многоразовая', cooldownDaysLeft: 0, redeemedCount: 0, once: fd.get('kind') === 'Разовая награда' }); STATE.section = 'teahouse'; STATE.mode = 'normal'; showToast('茶', 'Награда добавлена', '');
      } else if (type === 'editEntry') {
        const entry = STATE.journal.find(x => x.id === Number(e.target.dataset.entryId)); if (entry) entry.note = (fd.get('note') || '').toString().trim(); showToast('記', 'Сохранено', '');
      }
      STATE.modal = null; renderAll();
    }
  });

  const customArtInput = document.getElementById('customArtInput');
  document.getElementById('uploadArtBtn').addEventListener('click', () => customArtInput.click());
  customArtInput.addEventListener('change', () => {
    const f = customArtInput.files && customArtInput.files[0]; if (!f) return;
    if (STATE.customBgUrl) URL.revokeObjectURL(STATE.customBgUrl);
    STATE.customBgUrl = URL.createObjectURL(f); STATE.pureInk = false; STATE.section = 'path'; STATE.mode = 'normal';
    renderAll(); showToast('道', 'Свой арт применён', '');
  });

  document.getElementById('ceremonyOverlay').addEventListener('click', closeCeremony);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCeremony(); STATE.modal = null; STATE.moreSheetOpen = false; STATE.mobQuickOpen = false; STATE.editingElementId = null; renderAll(); }
  });

  renderAll();
})();
