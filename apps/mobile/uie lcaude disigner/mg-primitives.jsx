// MotoGest icons + shared primitives
// Stroke-based, monoline. Uses currentColor.

const Icon = ({ d, size = 22, stroke = 2, fill = 'none', children, viewBox = '0 0 24 24' }) => (
  <svg width={size} height={size} viewBox={viewBox} fill={fill} stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);

const IcHome = (p) => <Icon {...p}><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></Icon>;
const IcRoute = (p) => <Icon {...p}><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v3a4 4 0 0 0 4 4h4a4 4 0 0 1 0 0"/><path d="M14 15.5h1.5"/></Icon>;
const IcFuel = (p) => <Icon {...p}><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h14"/><path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-2-2"/><path d="M8 8h4"/></Icon>;
const IcChart = (p) => <Icon {...p}><path d="M3 21h18"/><rect x="5" y="13" width="3" height="6" rx="1"/><rect x="10.5" y="9" width="3" height="10" rx="1"/><rect x="16" y="5" width="3" height="14" rx="1"/></Icon>;
const IcBike = (p) => <Icon {...p}><circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17l3-7h5l3 7"/><path d="M14 5h2l1 3"/><path d="M8.5 10h6"/></Icon>;
const IcWrench = (p) => <Icon {...p}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a1.5 1.5 0 0 0 2.1 2.1l6-6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-2.1z"/></Icon>;
const IcTarget = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></Icon>;
const IcDoc = (p) => <Icon {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></Icon>;
const IcArrowR = (p) => <Icon {...p}><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></Icon>;
const IcArrowL = (p) => <Icon {...p}><path d="M19 12H5"/><path d="M11 5l-7 7 7 7"/></Icon>;
const IcChevR = (p) => <Icon {...p}><path d="M9 5l7 7-7 7"/></Icon>;
const IcChevD = (p) => <Icon {...p}><path d="M5 9l7 7 7-7"/></Icon>;
const IcChevU = (p) => <Icon {...p}><path d="M5 15l7-7 7 7"/></Icon>;
const IcPlus = (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>;
const IcBell = (p) => <Icon {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></Icon>;
const IcAlert = (p) => <Icon {...p}><path d="M12 3l10 18H2z"/><path d="M12 10v5"/><circle cx="12" cy="18" r="0.6" fill="currentColor"/></Icon>;
const IcCheck = (p) => <Icon {...p}><path d="M4 12l5 5L20 6"/></Icon>;
const IcClose = (p) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18"/></Icon>;
const IcPlay = (p) => <Icon viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}><path d="M7 5l12 7-12 7z"/></Icon>;
const IcPause = (p) => <Icon viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></Icon>;
const IcStop = (p) => <Icon viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}><rect x="6" y="6" width="12" height="12" rx="2"/></Icon>;
const IcUser = (p) => <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Icon>;
const IcCog = (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></Icon>;
const IcSpark = (p) => <Icon {...p}><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/></Icon>;
const IcCal = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></Icon>;
const IcMap = (p) => <Icon {...p}><path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></Icon>;
const IcShield = (p) => <Icon {...p}><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/></Icon>;
const IcEdit = (p) => <Icon {...p}><path d="M14 4l6 6L9 21H3v-6z"/><path d="M14 4l3-3 6 6-3 3"/></Icon>;
const IcDot = (p) => <Icon viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}><circle cx="12" cy="12" r="3.5"/></Icon>;
const IcGauge = (p) => <Icon {...p}><path d="M3 16a9 9 0 0 1 18 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/></Icon>;
const IcCoin = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M9 9.5c0-1 1-2 3-2s3 1 3 2-1 1.5-3 2-3 1-3 2 1 2 3 2 3-1 3-2"/><path d="M12 5.5v2M12 16.5v2"/></Icon>;
const IcTrend = (p) => <Icon {...p}><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></Icon>;
const IcLock = (p) => <Icon {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></Icon>;
const IcInfo = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></Icon>;

// Counting number hook — animates from 0 (or from previous value) to target
function useCountUp(target, { duration = 900, decimals = 0, key = 0 } = {}) {
  const [val, setVal] = React.useState(0);
  const fromRef = React.useRef(0);
  React.useEffect(() => {
    const from = fromRef.current;
    const to = target;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = from + (to - from) * eased;
      setVal(v);
      if (t < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, key, duration]);
  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('pt-BR');
}

// formats currency BRL
const brl = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brlShort = (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR');

// Staggered fade-in wrapper
function Stagger({ children, delay = 60, start = 0, className = '', style = {} }) {
  const arr = React.Children.toArray(children);
  return arr.map((c, i) => (
    <div key={i} className={'mg-fade-in-down ' + className}
         style={{ ...style, animationDelay: `${start + i * delay}ms` }}>
      {c}
    </div>
  ));
}

// Animated bar
function MGBar({ value, max = 100, color, height = 6, delay = 200 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.width = '0%';
    const t = setTimeout(() => {
      el.style.width = Math.max(0, Math.min(100, (value / max) * 100)) + '%';
    }, delay);
    return () => clearTimeout(t);
  }, [value, max, delay]);
  return (
    <div className="mg-bar" style={{ height }}>
      <div ref={ref} className="fill" style={{ background: color || 'var(--mg-primary)' }} />
    </div>
  );
}

// Tap-scale wrapper for cards
function Pressable({ children, onClick, style, className = '' }) {
  return (
    <div className={'pressable ' + className}
         onClick={onClick}
         style={{ cursor: 'pointer', ...style }}
         onTouchStart={() => {}}>
      {children}
    </div>
  );
}

Object.assign(window, {
  IcHome, IcRoute, IcFuel, IcChart, IcBike, IcWrench, IcTarget, IcDoc,
  IcArrowR, IcArrowL, IcChevR, IcChevD, IcChevU, IcPlus, IcBell, IcAlert,
  IcCheck, IcClose, IcPlay, IcPause, IcStop, IcUser, IcCog, IcSpark,
  IcCal, IcMap, IcShield, IcEdit, IcDot, IcGauge, IcCoin, IcTrend, IcLock, IcInfo,
  useCountUp, brl, brlShort, Stagger, MGBar, Pressable,
});
