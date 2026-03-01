import { useState } from 'react';

/* ───── SVG Icon Components ───── */
const IconHammer = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>
);
const IconPhone = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const IconSend = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>
);
const IconMenu = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
const IconX = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
const IconStar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const IconRuler = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>
);
const IconShield = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
);
const IconClock = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
);
const IconChevron = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
const IconHome = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
);

// Category icons as emoji-like text for simplicity
const categoryIcons: Record<string, React.ReactNode> = {
  'hammer': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>,
  'paint': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/></svg>,
  'layers': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>,
  'panel': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></svg>,
  'bulb': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
  'home': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>,
  'tree': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14h2a2 2 0 0 0 0-4h-.5a.5.5 0 0 1-.4-.8 4 4 0 1 0-7.2 0 .5.5 0 0 1-.4.8H10a2 2 0 1 0 0 4h2"/><path d="M12 14v8"/><path d="M8 22h8"/></svg>,
  'door': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>,
  'shield': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>,
  'sofa': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/></svg>,
  'pencil': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>,
  'package': <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>,
};

/* ───── Data ───── */
const serviceCategories = [
  {
    title: "Общестроительные работы",
    iconKey: 'hammer',
    services: [
      { id: 1, name: "Демонтажные работы", desc: "Полный демонтаж внутренних перегородок, старых покрытий, сантехники и электроустановок с вывозом мусора." },
      { id: 2, name: "Черновые строительные работы", desc: "Выравнивание стен и потолков, стяжка полов, гидроизоляция, устройство утепления." },
      { id: 3, name: "Возведение перегородок и облицовка", desc: "Каркасные/кирпичные перегородки, монтаж гипсокартона, блоков, облицовочные работы." },
    ]
  },
  {
    title: "Отделочные работы",
    iconKey: 'paint',
    services: [
      { id: 4, name: "Финишная отделка «под ключ»", desc: "Шпаклёвка, покраска, поклейка обоев, декоративные штукатурки, монтаж плинтусов и молдингов." },
      { id: 5, name: "Капитальный ремонт интерьера", desc: "Полный комплекс: демонтаж, черновые и финишные работы, замена инженерии." },
      { id: 6, name: "Косметический ремонт", desc: "Локальная реставрация поверхностей, покраска, замена напольных покрытий." },
    ]
  },
  {
    title: "Полы и покрытия",
    iconKey: 'layers',
    services: [
      { id: 7, name: "Устройство стяжки и наливных полов", desc: "Профессиональная цементная и самовыравнивающаяся стяжка с армированием." },
      { id: 8, name: "Монтаж паркета, ламината, плитки", desc: "Подготовка основания, технология укладки, шлифовка/лакировка паркета." },
    ]
  },
  {
    title: "Потолки и стены",
    iconKey: 'panel',
    services: [
      { id: 9, name: "Натяжные и подвесные потолки", desc: "Натяжные потолки, гипсокартонные конструкции, многоуровневые решения с подсветкой." },
      { id: 10, name: "Штукатурка и декоративная отделка", desc: "Механизированная/ручная штукатурка, нанесение декоративных покрытий и панно." },
    ]
  },
  {
    title: "Инженерные системы",
    iconKey: 'bulb',
    services: [
      { id: 11, name: "Электромонтажные работы", desc: "Полная прокладка электрики, щитки, УЗО/автоматы, розетки/выключатели." },
      { id: 12, name: "Сантехнические работы", desc: "Монтаж/замена водопровода, канализации, разводка, установка сантехники." },
      { id: 13, name: "Отопление и теплые полы", desc: "Проектирование и монтаж систем отопления, радиаторов, тёплых полов." },
      { id: 14, name: "Вентиляция и кондиционирование", desc: "Приточно-вытяжные системы, монтаж кондиционеров, рекуперация воздуха." },
    ]
  },
  {
    title: "Кровля и фасад",
    iconKey: 'home',
    services: [
      { id: 15, name: "Кровельные работы", desc: "Ремонт и полная замена кровли, устройство пирога кровли, монтаж водосточных систем." },
      { id: 16, name: "Фасадные работы и утепление", desc: "Утепление фасадов, отделка фасадными материалами, штукатурные фасады." },
    ]
  },
  {
    title: "Наружные и ландшафтные",
    iconKey: 'tree',
    services: [
      { id: 17, name: "Благоустройство участка и террас", desc: "Укладка тротуарной плитки, устройство террас, козырьков, заборов и ворот." },
      { id: 18, name: "Наружные конструкции", desc: "Навесы, веранды, беседки, садовые постройки." },
    ]
  },
  {
    title: "Окна и двери",
    iconKey: 'door',
    services: [
      { id: 19, name: "Замена и монтаж окон/балконов", desc: "ПВХ/алюминиевые/деревянные окна, остекление балконов, монтаж откосов." },
      { id: 20, name: "Установка дверей", desc: "Входные и межкомнатные двери: доставка, подгонка, доборы, фурнитура." },
    ]
  },
  {
    title: "Специальные работы",
    iconKey: 'shield',
    services: [
      { id: 21, name: "Реставрация после ЧП", desc: "Восстановление после пожара, залива, грибка — санация, сушка, восстановление." },
      { id: 22, name: "Антисептическая обработка", desc: "Обработка проблемных зон, защитные составы против плесени." },
      { id: 23, name: "Звуко- и теплоизоляция", desc: "Монтаж шумопоглощающих и теплоизоляционных материалов." },
    ]
  },
  {
    title: "Столярные и мебельные",
    iconKey: 'sofa',
    services: [
      { id: 24, name: "Мебель на заказ", desc: "Кухни, шкафы, встроенная мебель, лестницы и отделка деревом." },
      { id: 25, name: "Ремонт лестниц и перил", desc: "Восстановление, укрепление и финишная отделка лестниц." },
    ]
  },
  {
    title: "Дизайн и проектирование",
    iconKey: 'pencil',
    services: [
      { id: 26, name: "Архитектурное проектирование", desc: "Планы, 3D визуализация, подбор материалов и комплектующих." },
      { id: 27, name: "Авторский надзор", desc: "Контроль качества работ, соблюдение сметы и сроков." },
    ]
  },
  {
    title: "Услуги «под ключ»",
    iconKey: 'package',
    services: [
      { id: 28, name: "Ремонт под ключ", desc: "Эконом/стандарт/премиум — готовые комплекты работ и материалов под разные бюджеты." },
      { id: 29, name: "Реконструкция коттеджа", desc: "Полная перестройка планировки, замена коммуникаций и фасада." },
      { id: 30, name: "Срочные и аварийные выезды", desc: "Оперативный выезд мастера на объект для устранения аварийных ситуаций." },
    ]
  },
];

const advantages = [
  { icon: 'ruler', title: "Бесплатный замер", desc: "Выезд мастера на замер — бесплатно и без обязательств" },
  { icon: 'shield', title: "Работаем по договору", desc: "Фиксируем цену, объём и сроки — никаких сюрпризов" },
  { icon: 'clock', title: "Стаж 15 лет", desc: "Богатый опыт в ремонте квартир и частных домов" },
  { icon: 'star', title: "Гарантия качества", desc: "Официальная гарантия на все виды выполненных работ" },
];

const AdvantageIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'ruler': return <IconRuler />;
    case 'shield': return <IconShield />;
    case 'clock': return <IconClock />;
    case 'star': return (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    );
    default: return null;
  }
};

/* ───── Components ───── */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#hero" className="logo">
          <div className="logo-icon" style={{ color: '#2A1A0E' }}>
            <IconHammer />
          </div>
          <span className="logo-text">DLX Ремонт</span>
        </a>

        <nav className="nav-desktop">
          {[
            ['Услуги', '#services'],
            ['Портфолио', '#portfolio'],
            ['Преимущества', '#advantages'],
            ['Контакты', '#contacts'],
          ].map(([label, href]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>

        <div className="header-right">
          <a href="#contacts" className="btn-gold btn-gold-header">
            <IconPhone />
            Заказать звонок
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="burger-btn" aria-label="Menu">
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {[
          ['Услуги', '#services'],
          ['Портфолио', '#portfolio'],
          ['Преимущества', '#advantages'],
          ['Контакты', '#contacts'],
        ].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a href="#contacts" onClick={() => setMenuOpen(false)} className="btn-gold">
          <IconPhone />
          Заказать звонок
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero-pattern" />
      <div className="hero-glow1" />
      <div className="hero-glow2" />

      <div className="hero-content">
        <div className="hero-badge">
          <IconStar />
          <span>Стаж более 15 лет · Гарантия качества</span>
        </div>

        <h1>
          Ремонт квартир<br />
          и домов <span className="shimmer-gold">под ключ</span>
        </h1>

        <p className="hero-sub">
          Полный цикл ремонтных работ — от демонтажа до финишной отделки. Работаем по договору, соблюдаем сроки, гарантируем результат.
        </p>

        <div className="hero-buttons">
          <a href="#contacts" className="btn-gold-lg">
            <IconRuler />
            Бесплатный замер
          </a>
          <a href="#services" className="btn-outline-lg">
            Наши услуги
          </a>
        </div>

        <div className="hero-stats">
          {[
            ['500+', 'Проектов'],
            ['15', 'Лет опыта'],
            ['100%', 'По договору'],
            ['24/7', 'Поддержка'],
          ].map(([num, label]) => (
            <div key={label} className="stat-card">
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-indicator-inner">
          <div className="scroll-indicator-dot" />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  return (
    <section id="services" className="section services-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">Что мы делаем</span>
          <h2 className="section-title">Услуги и цены</h2>
          <div className="section-line" />
          <p className="section-desc">30 направлений ремонтных и строительных работ. Нажмите на категорию, чтобы увидеть подробности.</p>
        </div>

        <div className="services-grid">
          {serviceCategories.map((cat, idx) => {
            const isOpen = openCategory === idx;
            const icon = categoryIcons[cat.iconKey];

            return (
              <div
                key={idx}
                className={`service-card ${isOpen ? 'open' : ''}`}
                onClick={() => setOpenCategory(isOpen ? null : idx)}
              >
                <div className="service-card-header">
                  <div className="service-icon">{icon}</div>
                  <div className="service-card-info">
                    <h3 className="service-card-title">{cat.title}</h3>
                    <p className="service-card-count">
                      {cat.services.length} {cat.services.length > 4 ? 'услуг' : cat.services.length > 1 ? 'услуги' : 'услуга'}
                    </p>
                  </div>
                  <div className="service-chevron">
                    <IconChevron />
                  </div>
                </div>

                <div className="service-details">
                  {cat.services.map((s) => (
                    <div key={s.id} className="service-item">
                      <span className="service-item-num">{s.id}</span>
                      <div>
                        <h4 className="service-item-name">{s.name}</h4>
                        <p className="service-item-desc">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="service-card-accent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const portfolioItems = [
    { id: 1, label: 'Квартира 85 м²', tag: 'До / После' },
    { id: 2, label: 'Коттедж 200 м²', tag: 'До / После' },
    { id: 3, label: 'Студия 42 м²', tag: 'До / После' },
    { id: 4, label: 'Частный дом', tag: 'До / После' },
  ];

  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">Наши работы</span>
          <h2 className="section-title">Портфолио</h2>
          <div className="section-line" />
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <div key={item.id} className="portfolio-card">
              <div className="portfolio-bg">
                <div className="portfolio-lines" />
                <div className="portfolio-placeholder">
                  <div className="portfolio-placeholder-inner">
                    <div className="portfolio-placeholder-icon">
                      <IconHome />
                    </div>
                    <p className="portfolio-placeholder-text">Фото объекта</p>
                  </div>
                </div>
              </div>
              <div className="portfolio-overlay" />
              <div className="portfolio-tag">{item.tag}</div>
              <div className="portfolio-info">
                <h3 className="portfolio-label">{item.label}</h3>
                <p className="portfolio-sub">Капитальный ремонт</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdvantagesSection() {
  return (
    <section id="advantages" className="section advantages-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">Почему мы</span>
          <h2 className="section-title">Наши преимущества</h2>
          <div className="section-line" />
        </div>

        <div className="advantages-grid">
          {advantages.map((adv, idx) => (
            <div key={idx} className="advantage-card">
              <div className="advantage-icon">
                <AdvantageIcon type={adv.icon} />
              </div>
              <h3 className="advantage-title">{adv.title}</h3>
              <p className="advantage-desc">{adv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactsSection() {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', phone: '' });
  };

  return (
    <section id="contacts" className="section contacts-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">Связаться с нами</span>
          <h2 className="section-title">Контакты</h2>
          <div className="section-line" />
        </div>

        <div className="contacts-grid">
          <div className="contacts-info">
            <h3>Позвоните или напишите нам</h3>
            <p>Оставьте заявку, и мы перезвоним в течение 15 минут. Бесплатная консультация и выезд мастера на замер.</p>

            <a href="tel:+79999999999" className="contact-link">
              <div className="contact-link-icon phone-icon">
                <IconPhone />
              </div>
              <div>
                <p className="contact-link-label">Телефон</p>
                <p className="contact-link-value gold">+7 999 999-99-99</p>
              </div>
            </a>

            <a href="https://t.me/+79999999999" target="_blank" rel="noopener noreferrer" className="contact-link">
              <div className="contact-link-icon tg-icon">
                <IconSend />
              </div>
              <div>
                <p className="contact-link-label">Telegram</p>
                <p className="contact-link-value white">+7 999 999-99-99</p>
              </div>
            </a>
          </div>

          <div className="contact-form-wrapper">
            <h3>Оставить заявку</h3>
            <p>Перезвоним в течение 15 минут</p>

            {submitted ? (
              <div className="form-success">
                <div className="form-success-icon">
                  <IconCheck />
                </div>
                <h4>Заявка отправлена!</h4>
                <p>Мы перезвоним вам в ближайшее время.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Ваше имя</label>
                  <input
                    type="text"
                    placeholder="Иван Иванов"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Телефон</label>
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn-submit">
                  <IconSend />
                  Отправить заявку
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <div className="footer-logo-icon" style={{ color: '#2A1A0E' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>
          </div>
          <span className="footer-logo-text">DLX Ремонт</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} DLX Ремонт. Все права защищены.
        </p>
      </div>
    </footer>
  );
}

/* ───── Main App ───── */
export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#2A1A0E' }}>
      <Header />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <AdvantagesSection />
      <ContactsSection />
      <Footer />
    </div>
  );
}
