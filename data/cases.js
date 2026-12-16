// Данные карточек кейсов на главной. Порядок = порядок на странице (сильнейший кейс первым).
// Структура карточки: название, платформа и стек, проблема, результат. Тексты короткие.
// kind: 'concept' (личный проект) | 'real' (реальный клиент). resultNote: чем подкреплён результат (честная пометка).
export const cases = [
  {
    slug: 'rytmo',
    href: './rytmo.html',
    title: { ru: 'Rytmo', en: 'Rytmo' },
    platform: { ru: 'Мобильное приложение', en: 'Mobile app' },
    stack: ['Mobile', 'UX Research', 'Product Design', 'Prototyping'],
    kind: 'concept',
    problem: {
      ru: 'Люди бросают тренировки на 2–3 неделе, до первого результата.',
      en: 'People quit working out in week 2–3, before the first results.',
    },
    result: [
      { ru: '11 из 12 участников (92%) первым кликом попали на рекомендуемую тренировку.', en: '11 of 12 participants (92%) landed on the recommended workout with their first click.' },
      { ru: 'Средний SEQ по трём сценариям: 6.2 из 7.', en: 'Average SEQ across the three scenarios: 6.2 out of 7.' },
    ],
    cover: './uploads/rytmo-cover5.webp',
    tagline: { ru: 'Нашёл, почему люди бросают фитнес на 2–3 неделе, и собрал приложение, где 92% с первого клика попадают на нужную тренировку', en: 'Found why people quit fitness in week 2–3 and built an app where 92% reach the right workout with their first click' },
    // year: '2025', // год проекта: покажется рядом с названием
    blurb: { ru: 'Почему люди бросают фитнес-приложения на 2–3 неделе — и как удержать их до появления привычки', en: 'Why people abandon fitness apps in week 2–3 — and how to keep them until the habit sticks' },
  },
  {
    slug: 'campus',
    href: './campus.html',
    title: { ru: 'Campus', en: 'Campus' },
    platform: { ru: 'Веб, PWA', en: 'Web, PWA' },
    stack: ['PWA', 'UI Design', 'EdTech'],
    kind: 'concept',
    problem: {
      ru: 'Приложение вуза вылетает и не работает без интернета.',
      en: 'The university app crashes and does not work offline.',
    },
    // TODO: цифр по Campus нет, только обратная связь знакомых.
    result: {
      ru: 'PWA работает офлайн; Сергей поделился приложением с одногруппниками.',
      en: 'The PWA works offline; Sergei shared it with classmates.',
    },
    cover: './uploads/campus-cover5.webp',
    tagline: { ru: 'Заменил вылетающее приложение вуза своим PWA, которое показывает расписание без интернета', en: 'Replaced the crashing university app with my own PWA that shows the schedule offline' },
    // year: '2025', // год проекта: покажется рядом с названием
    blurb: { ru: 'Разработка своего приложения с расписанием пар в виде PWA. Офлайн-доступ вместо вылетающего официального приложения.', en: 'Built my own class-schedule app as a PWA. Offline access instead of a crashing official app.' },
  },
  {
    slug: 'dispatch',
    href: './dispatch.html',
    title: { ru: 'Диспетчерская консоль курьерской компании', en: 'Dispatcher Console for a Courier Company' },
    platform: { ru: 'Веб, B2B', en: 'Web, B2B' },
    stack: ['UX Research', 'Product Design'],
    kind: 'concept',
    problem: {
      ru: 'В сценарии с 100+ заказами таблица не помогает заранее увидеть риск по SLA.',
      en: 'In a 100+ order scenario, a spreadsheet does not reveal SLA risk in advance.',
    },
    result: {
      ru: 'Концепт предлагает заменить серию звонков массовым действием; эффект предстоит проверить.',
      en: 'The concept replaces repeated calls with one bulk action; the effect remains to be validated.',
    },
    cover: './uploads/dispatch-cover5.webp',
    tagline: { ru: 'Спроектировал концепт консоли: массовое переназначение вместо серии ручных звонков', en: 'Designed a console concept for bulk reassignment instead of repeated manual calls' },
    // year: '2025', // год проекта: покажется рядом с названием
    blurb: { ru: 'Концепт диспетчерского инструмента для сценария, в котором курьерской службе нужно контролировать много заказов и риски по SLA.', en: 'A dispatcher tool concept for a scenario where a courier service needs to manage many orders and SLA risks.' },
  },
  {
    slug: 'plata-qr',
    worksOnly: true,
    href: './plata-qr.html',
    title: { ru: 'Снятие наличных по QR в Plata', en: 'QR Cash Withdrawal for Plata' },
    platform: { ru: 'Мобильное приложение и банкомат', en: 'Mobile app and ATM' },
    stack: ['Mobile', 'UX Research', 'Product Design', 'Prototyping'],
    kind: 'concept',
    problem: {
      ru: 'Клиенту нужно снять деньги без физической карты и понять, где применить QR, кто может им воспользоваться и чем закончилась операция.',
      en: 'Customers need to withdraw without a physical card and understand where to use the QR, who can use it and how the transaction ended.',
    },
    result: {
      ru: 'Три респондента прошли основной сценарий прототипа; продуктовые метрики предложены для проверки после запуска.',
      en: 'Three respondents completed the prototype’s main flow; product metrics were proposed for post-launch validation.',
    },
    cover: './uploads/plata/cover.webp',
    tagline: { ru: 'Спроектировал QR-снятие наличных: два пути к банкомату, передача кода и понятный результат операции', en: 'Designed QR cash withdrawal: two ways to an ATM, code sharing and a clear transaction outcome' },
    blurb: { ru: 'Сквозной сценарий снятия наличных без физической карты: интервью, поиск банкомата, создание QR, безопасность и обработка ошибок.', en: 'An end-to-end cardless cash withdrawal flow: interviews, ATM discovery, QR creation, security and error recovery.' },
  },
  {
    slug: 'vpnmini',
    worksOnly: true,
    soon: true, // кейс пока не готов: карточка не кликается, при наведении метка «Скоро»
    href: './vpnmini.html',
    title: { ru: 'Telegram Mini App для VPN-сервиса', en: 'Telegram Mini App for a VPN Service' },
    stack: ['Mobile', 'UX Research', 'Product Design'],
    kind: 'concept',
    tagline: { ru: 'Перенёс управление VPN и подпиской внутрь Telegram', en: 'Moved VPN and subscription management inside Telegram' },
    // year: '2025', // год проекта: покажется рядом с названием
    blurb: { ru: 'Управление личным VPN и подпиской прямо внутри Telegram.', en: 'Managing a personal VPN and its subscription entirely inside Telegram.' },
    cover: './uploads/vpnmini-cover5.webp',
  },
];
