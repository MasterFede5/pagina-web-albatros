/* ============================================================
   GRUPO CULTURAL ALBATROS · Campus Virtual — App
   ============================================================ */
const { useState, useEffect, useRef, useMemo } = React;
const { COURSES, NAV, NAV_FOOT, NOTICES, AGENDA } = window.LMS;

/* ---------- helpers ---------- */
function Icon({ name, className, fill }) {
  const p = window.ICONS[name] || '';
  return (
    <svg className={'ico ' + (fill ? 'ico--fill ' : '') + (className || '')}
      viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: p }} />
  );
}
const LESSON_ICON = { video: 'play', doc: 'doc', quiz: 'quiz', edit: 'edit' };
const LESSON_KIND = { video: 'Video', doc: 'Lectura', quiz: 'Quiz', edit: 'Entrega' };
const STAT_ICON = { done: 'checkCircle', active: 'play', todo: 'clock', locked: 'lock' };

function todayES() {
  const d = new Date();
  const s = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const ALBATROS_MARK = (
  <svg viewBox="0 0 48 48" className="mark" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 17c8 1 13 4 20 9 7-5 12-8 20-9-5 6-11 9-20 11C15 26 9 23 4 17Z" />
    <path d="M24 26c0 5-1 9-3 13M24 26c0 5 1 9 3 13" opacity=".55" />
    <circle cx="24" cy="22.5" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

/* ============================================================
   TOP BAR
   ============================================================ */
function TopBar({ onMenu, onBell, bellOpen, onBrand, onGrid, view }) {
  return (
    <header className="topbar">
      <div className="tb-left">
        <button className="iconbtn" onClick={onMenu} aria-label="Menú"><Icon name="menu" /></button>
        <button className={'iconbtn' + (bellOpen ? ' active' : '')} onClick={onBell} aria-label="Notificaciones">
          <Icon name="bell" /><span className="dot">4</span>
        </button>
        <div className="brand" onClick={onBrand}>
          {ALBATROS_MARK}
          <div className="wm">
            <b>Albatros</b>
            <span>Campus Virtual</span>
          </div>
        </div>
      </div>
      <div className="tb-right">
        <div className="tb-search">
          <Icon name="search" />
          <input placeholder="Buscar cursos, lecciones, tareas…" />
        </div>
        <button className={'iconbtn' + (view === 'courses' ? ' active' : '')} onClick={onGrid} aria-label="Mis cursos"><Icon name="grid" /></button>
        <button className="avatar" title="María José Álvarez">MA</button>
      </div>
    </header>
  );
}

/* ============================================================
   DRAWER
   ============================================================ */
function Drawer({ open, onClose, view, go }) {
  return (
    <React.Fragment>
      <div className={'scrim' + (open ? ' show' : '')} onClick={onClose} />
      <aside className={'drawer' + (open ? ' show' : '')}>
        <div className="dr-head">
          {ALBATROS_MARK}
          <div className="wm">
            <b style={{ fontFamily: 'var(--serif)', fontSize: 19, letterSpacing: '.1em', textTransform: 'uppercase', display: 'block', lineHeight: 1 }}>Albatros</b>
            <span style={{ fontSize: 9.5, letterSpacing: '.36em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600 }}>Grupo Cultural</span>
          </div>
        </div>
        <div className="dr-prof">
          <div className="avatar">MA</div>
          <div>
            <b>María José Álvarez</b>
            <span>3.º Bachillerato · Grupo A</span>
          </div>
        </div>
        <nav className="dr-nav scrl">
          <div className="dr-sec">Navegación</div>
          {NAV.map(n => (
            <button key={n.id} className={'dr-item' + (view === n.id || (n.id === 'courses' && view === 'detail') ? ' on' : '')}
              onClick={() => { go(n.id); onClose(); }}>
              <Icon name={n.icon} /> {n.label}
              {n.badge ? <span className="badge">{n.badge}</span> : null}
            </button>
          ))}
          <div className="dr-sec">Cuenta</div>
          {NAV_FOOT.map(n => (
            <button key={n.id} className="dr-item" onClick={() => { go(n.id); onClose(); }}>
              <Icon name={n.icon} /> {n.label}
            </button>
          ))}
        </nav>
        <div className="dr-foot">
          <div style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '.04em', lineHeight: 1.6 }}>
            Ciclo lectivo 2026 · v2.4<br />Campus Virtual Albatros
          </div>
        </div>
      </aside>
    </React.Fragment>
  );
}

/* ============================================================
   NOTIFICATIONS POPOVER
   ============================================================ */
function NotifPop({ onClose }) {
  return (
    <React.Fragment>
      <div style={{ position: 'fixed', inset: 0, zIndex: 50 }} onClick={onClose} />
      <div className="pop">
        <div className="pop-head"><b>Notificaciones</b><span>Marcar leídas</span></div>
        {NOTICES.map((n, i) => (
          <div className="note" key={i}>
            <div className="ni" style={{ background: n.accent }}><Icon name={n.icon} /></div>
            <div className="nt">
              <b style={{ color: n.accent === '#b8332b' ? '#e07a72' : 'var(--gold)' }}>{n.course}</b>
              <p>{n.text}</p>
              <span>{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}

/* ============================================================
   HOME — radial arc menu
   ============================================================ */
function Home({ openCourse, setHoverImg }) {
  const stageRef = useRef(null);
  const [dim, setDim] = useState({ w: 1440, h: 820 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const apply = () => setDim(prev => {
      const w = el.clientWidth, h = el.clientHeight;
      return (prev.w === w && prev.h === h) ? prev : { w, h };
    });
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    apply();
    return () => ro.disconnect();
  }, []);

  const geo = useMemo(() => {
    const { w, h } = dim;
    if (!w || !h) return { cx: 0, cy: 0, R: 0, nodes: [], aMax: 0 };
    const cx = -0.34 * w;
    const cy = 0.52 * h;
    const R = 0.34 * w + Math.abs(cx);      // rightmost point ≈ 0.46w
    const n = COURSES.length;
    const spanTop = 0.12 * h, spanBot = 0.90 * h;
    // derive max angle so nodes fit between spanTop/spanBot
    const maxSin = Math.min(0.999, ((spanBot - spanTop) / 2) / R);
    const maxA = Math.asin(maxSin);
    const nodes = COURSES.map((c, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const a = -maxA + t * (2 * maxA);
      return { c, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
    });
    return { cx, cy, R, nodes, aMax: maxA };
  }, [dim]);

  return (
    <div className="home">
      <div className="home-stage" ref={stageRef}>
        {/* concentric arc rings (bounded paths — export safe) */}
        <svg className="rings">
          {(() => {
            const a = geo.aMax + 0.06;
            const d = (rr) => {
              const px = (t) => [geo.cx + rr * Math.cos(t), geo.cy + rr * Math.sin(t)];
              const [x0, y0] = px(-a), [x1, y1] = px(a);
              return `M${x0.toFixed(1)} ${y0.toFixed(1)} A ${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
            };
            return (
              <React.Fragment>
                <path d={d(geo.R + 30)} stroke="rgba(201,162,75,.16)" strokeWidth="1" />
                <path d={d(geo.R)} stroke="rgba(243,238,227,.20)" strokeWidth="1" />
                <path d={d(geo.R - 34)} stroke="rgba(243,238,227,.09)" strokeWidth="1" />
              </React.Fragment>
            );
          })()}
        </svg>

        {/* identity / glance */}
        <div className="glance">
          <div className="city">Grupo Cultural Albatros</div>
          <h1>Campus<br />Virtual</h1>
          <div className="when">{todayES()}</div>
          <div className="temp">
            <span className="deg">21°</span>
            <Icon name="cloud" className="ico" />
            <small>Parcialmente nublado<br />Bosque nuboso · Sede central</small>
          </div>
          <div className="streak">
            <Icon name="flame" /> <span>Racha de <b>12 días</b> de estudio</span>
          </div>
        </div>

        {/* nodes */}
        {geo.nodes.map(({ c, x, y }) => {
          const r = 36, circ = 2 * Math.PI * r;
          const off = circ * (1 - c.progress / 100);
          return (
            <div key={c.id} className="node" style={{ left: x, top: y, '--node-accent': c.accent }}
              onClick={() => openCourse(c)}
              onMouseEnter={() => setHoverImg(c.img)}
              onMouseLeave={() => setHoverImg(null)}>
              <div className="ring-btn">
                <Icon name={c.icon} />
                <svg className="prog" width="74" height="74" viewBox="0 0 74 74">
                  <circle className="track" cx="37" cy="37" r={r} />
                  <circle className="fill" cx="37" cy="37" r={r} strokeDasharray={circ} strokeDashoffset={off} />
                </svg>
              </div>
              <div className="lbl">
                <b>{c.name}</b>
                <span>{c.progress}% · {c.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* agenda */}
      <div className="agenda">
        <div className="ag-head">
          <div>
            <div className="eyebrow">Próximas entregas</div>
            <b>Mi agenda</b>
          </div>
          <Icon name="calendar" className="ico" />
        </div>
        <div className="ag-list scrl">
          {AGENDA.map((a, i) => (
            <div className="ag-row" key={i}>
              <div className="ag-date"><b>{a.day}</b><span>{a.mon}</span></div>
              <div className="meta">
                <b>{a.task}</b>
                <span><i style={{ background: a.accent }}></i>{a.course}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   COURSES GRID
   ============================================================ */
function CoursesGrid({ openCourse }) {
  const [filter, setFilter] = useState('todos');
  const list = filter === 'progreso'
    ? COURSES.filter(c => c.progress > 0 && c.progress < 100)
    : COURSES;
  return (
    <div className="view scrl fade-in">
      <div className="view-head">
        <div>
          <div className="eyebrow">Ciclo lectivo 2026</div>
          <h1>Mis Cursos</h1>
          <p>{COURSES.length} materias activas · 3.º Bachillerato</p>
        </div>
        <div className="seg">
          {['todos', 'progreso'].map(f => (
            <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
              {f === 'todos' ? 'Todos' : 'En progreso'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {list.map(c => (
          <article className="ccard" key={c.id} onClick={() => openCourse(c)}>
            <div className="ph" style={{ backgroundImage: `url(${c.img})` }} />
            <div className="ov" />
            <div className="body">
              <div className="topline">
                <div className="cico" style={{ color: '#fff' }}><Icon name={c.icon} /></div>
                <span className="code">{c.code}</span>
              </div>
              <div className="foot">
                <h3>{c.name}</h3>
                <div className="sub">{c.subtitle}</div>
                <div className="teacher" style={{ marginTop: 12 }}><Icon name="user" className="ico" />{c.teacher}</div>
                <div className="bar"><i style={{ width: c.progress + '%', background: c.accent }} /></div>
                <div className="pct"><span>Progreso</span><b>{c.progress}%</b></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   COURSE DETAIL
   ============================================================ */
function CourseDetail({ course, back }) {
  const [tab, setTab] = useState('temario');
  const [open, setOpen] = useState(() => course.modules.map((_, i) => i === 0 || course.modules[i].lessons.some(l => l.status === 'active')));
  const totalLessons = course.modules.reduce((a, m) => a + m.lessons.length, 0);
  const doneLessons = course.modules.reduce((a, m) => a + m.lessons.filter(l => l.status === 'done').length, 0);

  const ringR = 30, ringC = 2 * Math.PI * ringR;

  return (
    <div className="detail scrl fade-in">
      <button className="det-back" onClick={back}><Icon name="arrowL" /> Volver al campus</button>
      <div className="det-hero">
        <div className="ph" style={{ backgroundImage: `url(${course.img})` }} />
        <div className="ov" />
        <div className="inner">
          <div className="det-titlewrap">
            <div className="cico" style={{ color: '#fff' }}><Icon name={course.icon} /></div>
            <div>
              <div className="code">{course.code} · {course.credits} créditos</div>
              <h1>{course.name}</h1>
              <div className="sub">{course.subtitle} · {course.teacher}</div>
            </div>
          </div>
          <div className="det-stats">
            <div className="st"><b>{course.progress}%</b><span>Avance</span></div>
            <div className="st"><b>{doneLessons}/{totalLessons}</b><span>Lecciones</span></div>
            <div className="st"><b>{course.modules.length}</b><span>Unidades</span></div>
          </div>
        </div>
      </div>

      <div className="tabs">
        {[['temario', 'Temario'], ['tareas', 'Tareas'], ['notas', 'Calificaciones'], ['recursos', 'Recursos'], ['foro', 'Foro']].map(([k, l]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      <div className="det-body">
        <div>
          {tab === 'temario' && course.modules.map((m, mi) => (
            <div className={'module' + (open[mi] ? ' open' : '')} key={mi}>
              <div className="mod-head" onClick={() => setOpen(o => o.map((v, i) => i === mi ? !v : v))}>
                <span className="num">{String(mi + 1).padStart(2, '0')}</span>
                <b>{m.title}</b>
                <span className="meta">{m.lessons.length} lecciones</span>
                <Icon name="chevronD" className="chev" />
              </div>
              <div className="mod-lessons">
                {m.lessons.map((l, li) => (
                  <div className={'lesson s-' + l.status} key={li}>
                    <div className="lico"><Icon name={LESSON_ICON[l.type]} /></div>
                    <div className="lt">
                      <b>{l.title}</b>
                      <span>{LESSON_KIND[l.type]}</span>
                    </div>
                    {l.status === 'active' && <span className="pill now">En curso</span>}
                    <span className="dur"><Icon name={l.type === 'edit' ? 'calendar' : 'clock'} />{l.dur}</span>
                    <Icon name={STAT_ICON[l.status]} className="stat" />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {tab === 'tareas' && (
            <div className="placeholder" style={{ height: 320 }}>
              <div className="pico"><Icon name="edit" /></div>
              <h2>Tareas del curso</h2>
              <p>Aquí aparecerán las entregas, fechas límite y rúbricas de evaluación de {course.name}.</p>
            </div>
          )}
          {tab === 'notas' && (
            <div className="placeholder" style={{ height: 320 }}>
              <div className="pico"><Icon name="chart" /></div>
              <h2>Calificaciones</h2>
              <p>Promedio actual y desglose por unidad para {course.name}.</p>
            </div>
          )}
          {tab === 'recursos' && (
            <div className="placeholder" style={{ height: 320 }}>
              <div className="pico"><Icon name="library" /></div>
              <h2>Recursos y materiales</h2>
              <p>Lecturas, presentaciones y enlaces de apoyo del curso.</p>
            </div>
          )}
          {tab === 'foro' && (
            <div className="placeholder" style={{ height: 320 }}>
              <div className="pico"><Icon name="users" /></div>
              <h2>Foro de la clase</h2>
              <p>Participa en debates y resuelve dudas con tu grupo y docente.</p>
            </div>
          )}
        </div>

        {/* right rail */}
        <div className="rail">
          <div className="panel">
            <div className="pc">
              <button className="cta"><Icon name="play" fill /> Continuar lección</button>
              <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 12, lineHeight: 1.5 }}>
                <b style={{ color: 'var(--ivory)' }}>Siguiente:</b> {course.next}
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="ph-head"><div className="eyebrow">Tu avance</div><b>Progreso del curso</b></div>
            <div className="pc">
              <div className="ring-stat">
                <svg width="76" height="76" viewBox="0 0 76 76">
                  <circle cx="38" cy="38" r={ringR} fill="none" stroke="rgba(243,238,227,.14)" strokeWidth="6" />
                  <circle cx="38" cy="38" r={ringR} fill="none" stroke={course.accent} strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={ringC} strokeDashoffset={ringC * (1 - course.progress / 100)} />
                </svg>
                <div>
                  <div className="rs-num">{course.progress}%</div>
                  <div className="rs-lbl">completado</div>
                  <div className="rs-sub">{doneLessons} de {totalLessons} lecciones</div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="ph-head"><div className="eyebrow">Información</div><b>Detalles</b></div>
            <div className="pc">
              <div className="kv"><span className="k"><Icon name="user" />Docente</span><span className="v">{course.teacher.replace(/^Mtr[ao]\.\s/, '')}</span></div>
              <div className="kv"><span className="k"><Icon name="award" />Créditos</span><span className="v">{course.credits}</span></div>
              <div className="kv"><span className="k"><Icon name="book" />Unidades</span><span className="v">{course.modules.length}</span></div>
              <div className="kv"><span className="k"><Icon name="doc" />Código</span><span className="v">{course.code}</span></div>
            </div>
          </div>

          <div className="panel">
            <div className="ph-head"><div className="eyebrow">Material</div><b>Recursos</b></div>
            <div className="pc">
              <div className="res"><Icon name="doc" /><b>Guía de la unidad</b><span>PDF</span></div>
              <div className="res"><Icon name="video" /><b>Clase grabada</b><span>32 min</span></div>
              <div className="res"><Icon name="download" /><b>Material de apoyo</b><span>ZIP</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PLACEHOLDER VIEWS
   ============================================================ */
const PH = {
  calendar: ['calendar', 'Calendario', 'Visualiza clases, entregas y evaluaciones de todas tus materias en una sola vista.'],
  tasks: ['edit', 'Tareas', 'Todas tus entregas pendientes y completadas, ordenadas por fecha límite.'],
  grades: ['chart', 'Calificaciones', 'Tu boleta de notas, promedios por materia y evolución a lo largo del ciclo.'],
  messages: ['message', 'Mensajes', 'Conversaciones con docentes y compañeros del Grupo Cultural Albatros.'],
  library: ['library', 'Biblioteca', 'Acervo de lecturas, recursos y materiales de consulta del campus.'],
  forum: ['users', 'Foros', 'Espacios de debate y comunidad para cada curso y proyecto.'],
  settings: ['settings', 'Configuración', 'Preferencias de tu cuenta, notificaciones y privacidad.'],
  logout: ['logout', 'Cerrar sesión', 'Has vuelto al inicio del campus.'],
};
function Placeholder({ id }) {
  const [icon, title, desc] = PH[id] || PH.calendar;
  return (
    <div className="view fade-in">
      <div className="placeholder">
        <div className="pico"><Icon name={icon} /></div>
        <h2>{title}</h2>
        <p>{desc}</p>
        <p style={{ color: 'var(--muted-2)', fontSize: 12, letterSpacing: '.04em' }}>Módulo en construcción · Prototipo Campus Albatros</p>
      </div>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */
function App() {
  const [view, setView] = useState(() => localStorage.getItem('alb_view') || 'home');
  const [courseId, setCourseId] = useState(() => localStorage.getItem('alb_course') || null);
  const [drawer, setDrawer] = useState(false);
  const [notif, setNotif] = useState(false);
  const [hoverImg, setHoverImg] = useState(null);

  useEffect(() => { localStorage.setItem('alb_view', view); }, [view]);
  useEffect(() => { if (courseId) localStorage.setItem('alb_course', courseId); }, [courseId]);

  const course = COURSES.find(c => c.id === courseId);
  const openCourse = (c) => { setCourseId(c.id); setView('detail'); setHoverImg(null); };
  const go = (id) => {
    if (id === 'logout') { setView('home'); return; }
    if (id === 'courses') { setView('courses'); return; }
    setView(id);
  };

  const showGlobalBg = view !== 'detail';

  return (
    <div className="app">
      {/* global background (home / grid / placeholders) */}
      {showGlobalBg && (
        <React.Fragment>
          <div className="bg-layer show" style={{ backgroundImage: 'url(assets/img/forest.webp)' }} />
          <div className={'bg-layer' + (hoverImg ? ' show' : '')} style={{ backgroundImage: hoverImg ? `url(${hoverImg})` : 'none' }} />
          <div className="bg-scrim" />
          <div className="bg-vign" />
        </React.Fragment>
      )}

      <TopBar
        view={view}
        bellOpen={notif}
        onMenu={() => setDrawer(true)}
        onBell={() => setNotif(v => !v)}
        onBrand={() => { setView('home'); }}
        onGrid={() => setView('courses')}
      />

      {notif && <NotifPop onClose={() => setNotif(false)} />}

      {view === 'home' && <Home openCourse={openCourse} setHoverImg={setHoverImg} />}
      {view === 'courses' && <CoursesGrid openCourse={openCourse} />}
      {view === 'detail' && course && <CourseDetail course={course} back={() => setView('home')} />}
      {['calendar', 'tasks', 'grades', 'messages', 'library', 'forum', 'settings', 'logout'].includes(view) && <Placeholder id={view} />}

      <Drawer open={drawer} onClose={() => setDrawer(false)} view={view} go={go} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
