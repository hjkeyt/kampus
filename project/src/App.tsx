import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  LocateFixed,
  Map,
  MapPin,
  Menu,
  Navigation,
  Search,
  Sparkles,
  Footprints,
  X,
} from 'lucide-react'

type Destination = {
  room: string
  name: string
  detail: string
  floor: number
  x: number
  y: number
  minutes: number
  distance: number
}

const destinations: Destination[] = [
  { room: '1233', name: 'Аудитория 1233', detail: '2 этаж · северное крыло', floor: 2, x: 68, y: 31, minutes: 4, distance: 120 },
  { room: '111', name: 'Аудитория 111', detail: '1 этаж · главный вход', floor: 1, x: 24, y: 73, minutes: 0, distance: 0 },
  { room: '215', name: 'Библиотека', detail: '2 этаж · центральный холл', floor: 2, x: 47, y: 49, minutes: 3, distance: 85 },
  { room: '301', name: 'Коворкинг', detail: '3 этаж · южное крыло', floor: 3, x: 75, y: 70, minutes: 6, distance: 180 },
  { room: '102', name: 'Деканат', detail: '1 этаж · левое крыло', floor: 1, x: 28, y: 37, minutes: 2, distance: 60 },
]

const schedule = [
  { time: '09:00', subject: 'Физика', room: '111', done: true },
  { time: '10:57', subject: 'Математика', room: '1233', active: true },
  { time: '13:20', subject: 'Программирование', room: '301' },
]

const dayOptions = [
  { key: 'ЧТ', date: '17', label: 'Четверг' },
  { key: 'ПТ', date: '18', label: 'Пятница' },
  { key: 'СБ', date: '19', label: 'Суббота' },
]

const schedulesByDay = {
  ЧТ: [
    { time: '10:20', subject: 'Проектирование', room: '102', done: true },
    { time: '12:10', subject: 'Английский язык', room: '215', done: true },
  ],
  ПТ: schedule,
  СБ: [
    { time: '11:00', subject: 'Практикум', room: '301' },
  ],
}

function FloorMap({ floor, destination, locating }: { floor: number; destination: Destination; locating: boolean }) {
  const showRoute = floor === destination.floor
  const targetX = destination.x * 9.1
  const targetY = destination.y * 6.75
  const routePath = destination.room === '111'
    ? `M250 505Q234 505 ${targetX} ${targetY + 16}`
    : `M250 505C310 468 330 430 380 405S${targetX - 45} ${targetY + 45} ${targetX} ${targetY + 16}`

  return (
    <svg className="campus-map" viewBox="0 0 1000 700" role="img" aria-label={`Карта ${floor} этажа корпуса КЖ`}>
      <defs>
        <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9eee8" />
          <stop offset="1" stopColor="#dce6df" />
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#193228" floodOpacity=".12" />
        </filter>
        <filter id="pinShadow" x="-100%" y="-100%" width="300%" height="300%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#20362e" floodOpacity=".28" />
        </filter>
        <pattern id="dotPattern" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="#81948b" opacity=".14" />
        </pattern>
      </defs>

      <rect width="1000" height="700" fill="url(#mapBg)" />
      <rect width="1000" height="700" fill="url(#dotPattern)" />

      <g opacity=".7">
        <path d="M0 110H205L270 70H460L520 0" stroke="#c9d5ce" strokeWidth="36" fill="none" />
        <path d="M790 0V138L920 242H1000" stroke="#c9d5ce" strokeWidth="30" fill="none" />
        <path d="M0 585H160L255 645H490" stroke="#c9d5ce" strokeWidth="40" fill="none" />
        <path d="M770 700V594L1000 470" stroke="#c9d5ce" strokeWidth="34" fill="none" />
      </g>

      <g filter="url(#shadow)">
        <path d="M162 147L730 105L864 206L809 536L613 608L246 574L120 430Z" fill="#f8faf7" stroke="#b7c6bc" strokeWidth="3" />
        <path d="M207 190L433 174L441 278L218 293Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />
        <path d="M448 173L692 155L739 194L711 286L456 279Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />
        <path d="M748 207L814 255L788 407L691 390L714 299Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />
        <path d="M686 402L785 420L770 498L601 559L574 452Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />
        <path d="M318 466L560 451L584 560L334 538Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />
        <path d="M171 390L307 383L304 529L234 517L166 428Z" fill="#d9e6df" stroke="#aebfb4" strokeWidth="2" />

        <path d="M218 308L704 297M321 294L318 449M573 288L566 437M685 390L574 433" stroke="#ccd8d1" strokeWidth="3" />
        <rect x="380" y="325" width="122" height="82" rx="14" fill="#edf3ef" stroke="#b9c9bf" strokeWidth="2" />
        <path d="M399 384l20-20 18 17 20-25 24 28" stroke="#829a8d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      <g className="map-labels" fill="#4d6358" fontFamily="Manrope, sans-serif" fontWeight="700">
        <text x="270" y="239" textAnchor="middle">{floor === 1 ? '102' : floor === 2 ? '211' : '310'}</text>
        <text x="575" y="226" textAnchor="middle">{floor === 1 ? '107' : floor === 2 ? '1233' : '315'}</text>
        <text x="737" y="342" textAnchor="middle">{floor === 1 ? '111' : floor === 2 ? '1235' : '318'}</text>
        <text x="446" y="374" textAnchor="middle" fontSize="15">ЛЕСТНИЦА</text>
        <text x="455" y="512" textAnchor="middle">{floor === 1 ? 'ХОЛЛ' : floor === 2 ? 'БИБЛИОТЕКА' : 'КОВОРКИНГ'}</text>
        <text x="223" y="458" textAnchor="middle">{floor === 1 ? 'ВХОД' : floor === 2 ? '220' : '301'}</text>
      </g>

      {showRoute ? (
        <g className="route-line">
          <path d={routePath} stroke="#214f3d" strokeWidth="18" strokeLinecap="round" fill="none" opacity=".12" />
          <path d={routePath} stroke="#77ef9a" strokeWidth="8" strokeLinecap="round" fill="none" strokeDasharray="3 18" />
          <path d={routePath} stroke="#285b45" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g>
          <path d="M250 505C302 459 350 441 410 393" stroke="#285b45" strokeWidth="4" strokeDasharray="9 10" fill="none" />
          <circle cx="420" cy="382" r="24" fill="#fff" stroke="#285b45" strokeWidth="3" />
          <text x="420" y="390" textAnchor="middle" fill="#285b45" fontSize="22" fontWeight="800">{destination.floor}</text>
        </g>
      )}

      <g transform="translate(250 505)" className={locating ? 'locating' : ''}>
        <circle r="35" fill="#2473e8" opacity=".13" />
        <circle r="15" fill="white" />
        <circle r="9" fill="#2473e8" />
      </g>

      {showRoute && (
        <g transform={`translate(${destination.x * 9.1} ${destination.y * 6.75})`} filter="url(#pinShadow)" className="destination-pin">
          <path d="M0 17C-25 17-42 0-42-22C-42-48-22-66 0-66C22-66 42-48 42-22C42 0 25 17 0 17Z" fill="#173d2e" />
          <circle cy="-25" r="21" fill="#78f09a" />
          <path d="M-8-25h16M0-33v16" stroke="#173d2e" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      <g transform="translate(815 98)">
        <circle r="37" fill="#fff" stroke="#d0ddd5" strokeWidth="2" />
        <path d="M0-20L10 7L0 2L-10 7Z" fill="#213e32" />
        <text y="24" textAnchor="middle" fill="#72857a" fontSize="11" fontWeight="800">С</text>
      </g>
    </svg>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState<'route' | 'schedule'>('route')
  const [destination, setDestination] = useState(destinations[0])
  const [floor, setFloor] = useState(2)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notice, setNotice] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [locating, setLocating] = useState(false)
  const [navigationStarted, setNavigationStarted] = useState(false)
  const [toast, setToast] = useState('')
  const [selectedDay, setSelectedDay] = useState<keyof typeof schedulesByDay>('ПТ')

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase()
    return destinations.filter((item) => !value || `${item.name} ${item.room}`.toLowerCase().includes(value))
  }, [query])

  const chooseDestination = (item: Destination) => {
    setDestination(item)
    setFloor(item.floor)
    setQuery('')
    setSearchOpen(false)
    setActiveTab('route')
    setNavigationStarted(false)
    setToast(`Маршрут до ${item.name.toLowerCase()} построен`)
    window.setTimeout(() => setToast(''), 2400)
  }

  const locateMe = () => {
    setLocating(true)
    setToast('Вы находитесь у аудитории 111')
    window.setTimeout(() => {
      setLocating(false)
      setToast('')
    }, 2200)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="кампусГид — на главную">
          <span className="brand-mark"><MapPin size={22} strokeWidth={2.7} /></span>
          <span>кампус<span>Гид</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          <button className={activeTab === 'schedule' ? 'active' : ''} onClick={() => setActiveTab('schedule')}>
            <CalendarDays size={18} /> расписание
          </button>
          <button className={activeTab === 'route' ? 'active' : ''} onClick={() => setActiveTab('route')}>
            <Navigation size={18} /> маршрут
          </button>
        </nav>

        <div className="top-actions">
          <span className="building-pill"><Building2 size={15} /> КЖ</span>
          <button className="icon-button notification-button" aria-label="Уведомления" onClick={() => setNotice((value) => !value)}>
            <Bell size={20} />
            {notice && <span />}
          </button>
          <button className="menu-button" aria-label="Открыть меню" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => { setActiveTab('schedule'); setMenuOpen(false) }}><CalendarDays /> Расписание</button>
          <button onClick={() => { setActiveTab('route'); setMenuOpen(false) }}><Navigation /> Маршрут</button>
        </div>
      )}

      <main id="top" className="workspace">
        <aside className="side-panel">
          <div className="panel-scroll">
            <button className="back-button" onClick={() => chooseDestination(destinations[1])}>
              <ArrowLeft size={17} /> назад
            </button>

            {activeTab === 'route' ? (
              <>
                <div className="eyebrow"><Sparkles size={15} /> Навигатор по корпусу</div>
                <h1>Где следующая пара?</h1>
                <p className="intro">Найдём аудиторию и проводим до двери.</p>

                <div className="search-wrap">
                  <Search size={20} />
                  <input
                    value={query}
                    onChange={(event) => { setQuery(event.target.value); setSearchOpen(true) }}
                    onFocus={() => setSearchOpen(true)}
                    placeholder="Аудитория или место"
                    aria-label="Поиск аудитории или места"
                  />
                  {query && <button aria-label="Очистить" onClick={() => setQuery('')}><X size={17} /></button>}
                  {searchOpen && (
                    <div className="search-results">
                      <div className="results-label">Быстрый поиск</div>
                      {filtered.length > 0 ? filtered.map((item) => (
                        <button key={item.room} onClick={() => chooseDestination(item)}>
                          <span className="result-icon"><MapPin size={17} /></span>
                          <span><strong>{item.name}</strong><small>{item.detail}</small></span>
                          <ChevronRight size={17} />
                        </button>
                      )) : <p className="empty-result">Ничего не найдено</p>}
                    </div>
                  )}
                </div>

                {notice && (
                  <div className="replacement-notice">
                    <div className="notice-icon"><Bell size={18} /></div>
                    <div>
                      <strong>Уведомление о замене</strong>
                      <p>Математика перенесена из 111 в 1233</p>
                    </div>
                    <button aria-label="Закрыть уведомление" onClick={() => setNotice(false)}><X size={16} /></button>
                  </div>
                )}

                <section className="next-class-card">
                  <div className="card-kicker"><span /> следующая пара</div>
                  <div className="class-heading">
                    <div>
                      <h2>Математика</h2>
                      <p><Clock3 size={16} /> 10:57 · через 12 минут</p>
                    </div>
                    <div className="time-badge">10:57</div>
                  </div>
                  <div className="room-row">
                    <div className="room-number">1233</div>
                    <div><span>аудитория</span><strong>1233</strong></div>
                    <span className="floor-tag">2 этаж</span>
                  </div>
                </section>

                <div className="route-summary">
                  <div className="route-title">
                    <div className="route-points"><span /><i /><span /></div>
                    <div><small>ОТ</small><strong>Вы · аудитория 111</strong></div>
                    <ArrowRight size={18} />
                    <div><small>ДО</small><strong>{destination.name}</strong></div>
                  </div>
                  <div className="route-stats">
                    <span><strong>{destination.minutes} мин</strong> пешком</span>
                    <span><strong>{destination.distance} м</strong> расстояние</span>
                    <span><strong>{destination.floor}</strong> этаж</span>
                  </div>
                  <button className={`start-button ${navigationStarted ? 'started' : ''}`} onClick={() => setNavigationStarted((value) => !value)}>
                    {navigationStarted ? <><Check size={20} /> Навигация началась</> : <><Navigation size={20} /> Начать маршрут</>}
                  </button>
                </div>
              </>
            ) : (
              <section className="schedule-panel">
                <div className="eyebrow"><CalendarDays size={15} /> {dayOptions.find((day) => day.key === selectedDay)?.label}, {dayOptions.find((day) => day.key === selectedDay)?.date} декабря</div>
                <h1>Расписание</h1>
                <p className="intro">{schedulesByDay[selectedDay].length} {schedulesByDay[selectedDay].length === 1 ? 'пара' : 'пары'} {selectedDay === 'ПТ' ? 'сегодня · одна замена' : 'в этот день'}</p>
                <div className="day-switcher">
                  {dayOptions.map((day) => (
                    <button key={day.key} className={day.key === selectedDay ? 'active' : ''} onClick={() => setSelectedDay(day.key as keyof typeof schedulesByDay)}>
                      {day.key}<span>{day.date}</span>
                    </button>
                  ))}
                </div>
                <div className="schedule-list">
                  {schedulesByDay[selectedDay].map((item) => (
                    <button key={item.time} className={'active' in item && item.active ? 'active' : ''} onClick={() => {
                      const room = destinations.find((place) => place.room === item.room)
                      if (room) chooseDestination(room)
                    }}>
                      <span className="schedule-time">{item.time}</span>
                      <span className="schedule-line"><i /></span>
                      <span className="schedule-info">
                        <strong>{item.subject}</strong>
                        <small>{'active' in item && item.active ? 'Замена · ' : ''}аудитория {item.room}</small>
                      </span>
                      {'done' in item && item.done ? <Check size={18} /> : <ChevronRight size={18} />}
                    </button>
                  ))}
                </div>
                <button className="route-next" onClick={() => chooseDestination(destinations[0])}>
                  <Navigation size={19} /> Маршрут к следующей паре
                </button>
              </section>
            )}
          </div>
        </aside>

        <section className="map-panel">
          <div className="map-topline">
            <div className="location-chip"><span /> Корпус КЖ <ChevronRight size={14} /> {floor} этаж</div>
            <div className="map-status"><CircleDot size={14} /> Карта актуальна</div>
          </div>

          <FloorMap floor={floor} destination={destination} locating={locating} />

          <div className="floor-picker" aria-label="Выбор этажа">
            <span>ЭТАЖ</span>
            {[3, 2, 1].map((item) => (
              <button key={item} className={floor === item ? 'active' : ''} onClick={() => setFloor(item)}>{item}</button>
            ))}
          </div>

          <button className="locate-button" onClick={locateMe} aria-label="Показать моё местоположение">
            <LocateFixed size={21} /> <span>Где я?</span>
          </button>

          <div className="map-route-card">
            <div className="mini-route-icon"><Footprints size={22} /></div>
            <div><small>СЛЕДУЮЩИЙ ШАГ</small><strong>{floor === destination.floor ? 'Прямо 24 метра' : `Поднимитесь на ${destination.floor} этаж`}</strong></div>
            <ChevronRight />
          </div>

          {navigationStarted && (
            <div className="navigation-banner">
              <div className="turn-icon"><ArrowRight size={24} /></div>
              <div><small>ЧЕРЕЗ 24 МЕТРА</small><strong>Поверните направо</strong></div>
              <button onClick={() => setNavigationStarted(false)}>Завершить</button>
            </div>
          )}
        </section>
      </main>

      <nav className="bottom-nav" aria-label="Мобильная навигация">
        <button className={activeTab === 'schedule' ? 'active' : ''} onClick={() => setActiveTab('schedule')}><CalendarDays /><span>Расписание</span></button>
        <button className={activeTab === 'route' ? 'active' : ''} onClick={() => setActiveTab('route')}><Map /><span>Маршрут</span></button>
      </nav>

      {toast && <div className="toast"><Check size={17} /> {toast}</div>}
      {searchOpen && <button className="search-backdrop" aria-label="Закрыть поиск" onClick={() => setSearchOpen(false)} />}
    </div>
  )
}

export default App
