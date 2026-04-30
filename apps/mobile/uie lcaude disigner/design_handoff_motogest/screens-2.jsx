// MotoGest — Corrida (live race) + Trip analysis overlay

const PLATFORMS = [
  { id: 'ifood', name: 'iFood', color: '#EA1D2C' },
  { id: 'rappi', name: 'Rappi', color: '#FF7235' },
  { id: 'uber',  name: 'Uber',  color: '#E5E5E5' },
  { id: '99',    name: '99',    color: '#FFD500' },
  { id: 'indrive', name: 'inDrive', color: '#C1F11D' },
];

function Corrida({ onBack }) {
  const [running, setRunning] = React.useState(true);
  const [seconds, setSeconds] = React.useState(847);
  const [platform, setPlatform] = React.useState('ifood');
  const [showOverlay, setShowOverlay] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const fmtTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  };

  const dist = useCountUp(8.4, { duration: 900, decimals: 1 });
  const earned = useCountUp(64.50, { duration: 900, decimals: 2 });
  const rkm = (64.50 / 8.4);

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div className="mg-label">Corrida ativa</div>
        <div className="mg-icon-btn"><IcMap size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 120 }}>
        <Stagger delay={70}>
          <div style={{ padding: '12px 20px 0', textAlign: 'center' }}>
            <div className="mg-card" style={{ padding: '32px 22px', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: 22, right: 22, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--mg-red)' }} className="mg-blink" />
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--mg-red)', letterSpacing: '0.08em' }}>AO VIVO</span>
              </div>
              <div className="mg-label" style={{ textAlign: 'left' }}>Tempo decorrido</div>
              <div className="mg-num" style={{ fontSize: 56, marginTop: 8, color: 'var(--mg-text)', fontFeatureSettings: '"tnum"', textAlign: 'left' }}>
                {fmtTime(seconds)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--mg-border)' }}>
                <div style={{ textAlign: 'left' }}>
                  <div className="mg-label">Distância</div>
                  <div className="mg-num" style={{ fontSize: 22, marginTop: 4 }}>{dist}<span style={{ fontSize: 12, color: 'var(--mg-text-3)', marginLeft: 4 }}>km</span></div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div className="mg-label">Ganho</div>
                  <div className="mg-num" style={{ fontSize: 22, marginTop: 4, color: 'var(--mg-green)' }}>R$ {earned}</div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div className="mg-label">R$/km</div>
                  <div className="mg-num" style={{ fontSize: 22, marginTop: 4, color: 'var(--mg-primary)' }}>{rkm.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* platform picker */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-label" style={{ marginBottom: 10 }}>Plataforma</div>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 4 }}>
              {PLATFORMS.map(p => {
                const active = p.id === platform;
                return (
                  <button key={p.id} onClick={() => setPlatform(p.id)}
                    className={'mg-chip' + (active ? ' active' : '')}
                    style={active ? { background: p.color + '22', borderColor: p.color, color: p.color } : {}}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* deliveries list */}
          <div style={{ padding: '20px 20px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <div className="mg-label">Entregas desta corrida · 3</div>
              <button className="mg-chip" onClick={() => setShowOverlay(true)}>
                <IcSpark size={12} /> Analisar próxima
              </button>
            </div>
            <div className="mg-card">
              {[
                { addr: 'R. Augusta, 1240', val: 18.50, km: 2.8, ok: true },
                { addr: 'Av. Paulista, 900', val: 24.00, km: 3.2, ok: true },
                { addr: 'R. Oscar Freire, 521', val: 22.00, km: 2.4, ok: true },
              ].map((it, i, arr) => (
                <div key={i} style={{
                  padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
                  borderBottom: i < arr.length - 1 ? '1px solid var(--mg-border)' : 'none',
                }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--mg-green-soft)', color: 'var(--mg-green)', display: 'grid', placeItems: 'center' }}>
                    <IcCheck size={14} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{it.addr}</div>
                    <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 2 }}>{it.km} km</div>
                  </div>
                  <div className="mg-num" style={{ fontSize: 16, color: 'var(--mg-green)' }}>R$ {it.val.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </Stagger>
      </div>

      {/* bottom action */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 20px 36px', background: 'linear-gradient(to top, var(--mg-bg) 60%, transparent)' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="mg-btn ghost" style={{ flex: 1 }} onClick={() => setRunning(r => !r)}>
            {running ? <><IcPause size={14} /> Pausar</> : <><IcPlay size={14} /> Retomar</>}
          </button>
          <button className="mg-btn danger" style={{ flex: 1.4 }} onClick={onBack}>
            <IcStop size={14} /> Encerrar
          </button>
        </div>
      </div>

      {showOverlay && <TripAnalysis onClose={() => setShowOverlay(false)} />}
    </div>
  );
}

function TripAnalysis({ onClose }) {
  // Mock incoming offer: R$ 6.50 / 4.2 km = R$ 1.55/km — below avg 1.92
  const offer = { val: 6.50, km: 4.2, plat: 'iFood', platColor: '#EA1D2C' };
  const rkm = offer.val / offer.km;
  const avg = 1.92;
  const ok = rkm >= avg;
  return (
    <div className="mg-fade-in" style={{
      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
      zIndex: 20, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    }} onClick={onClose}>
      <div className="mg-slide-up" onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--mg-bg)', borderTopLeftRadius: 28, borderTopRightRadius: 28,
          border: '1px solid var(--mg-border)', borderBottom: 'none', padding: '14px 20px 30px',
        }}>
        <div style={{ width: 38, height: 4, borderRadius: 100, background: 'var(--mg-border-2)', margin: '0 auto 18px' }} />

        <div className="mg-label" style={{ marginBottom: 8 }}>Nova oferta</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: offer.platColor }} />
          <span style={{ fontSize: 14, fontWeight: 500 }}>{offer.plat}</span>
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: 12, color: 'var(--mg-text-3)' }}>R. Cardeal Arcoverde, 2300</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          <div className="mg-card" style={{ padding: 16, textAlign: 'center' }}>
            <div className="mg-label">Pagamento</div>
            <div className="mg-num" style={{ fontSize: 28, marginTop: 6 }}>R$ {offer.val.toFixed(2)}</div>
          </div>
          <div className="mg-card" style={{ padding: 16, textAlign: 'center' }}>
            <div className="mg-label">Distância</div>
            <div className="mg-num" style={{ fontSize: 28, marginTop: 6 }}>{offer.km} <span style={{ fontSize: 13, color: 'var(--mg-text-3)' }}>km</span></div>
          </div>
        </div>

        {/* big verdict */}
        <div className="mg-card" style={{
          padding: 20, marginBottom: 16,
          borderColor: ok ? 'var(--mg-green)' : 'var(--mg-red)',
          background: ok ? 'var(--mg-green-soft)' : 'var(--mg-red-soft)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: ok ? 'var(--mg-green)' : 'var(--mg-red)',
              color: '#0F0F0F', display: 'grid', placeItems: 'center', flexShrink: 0,
            }}>
              {ok ? <IcCheck size={22} stroke={2.5} /> : <IcAlert size={22} stroke={2.5} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: ok ? 'var(--mg-green)' : 'var(--mg-red)' }}>
                {ok ? 'Vale a pena' : 'Abaixo da sua média'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--mg-text-2)', marginTop: 2 }}>
                R$ {rkm.toFixed(2)}/km · sua média é R$ {avg.toFixed(2)}/km
              </div>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--mg-text-3)', marginBottom: 6 }}>
              <span>R$ {rkm.toFixed(2)}</span>
              <span>Média R$ {avg.toFixed(2)}</span>
            </div>
            <div style={{ position: 'relative', height: 6, background: 'var(--mg-border-2)', borderRadius: 100, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(rkm/avg)*50}%`, background: ok ? 'var(--mg-green)' : 'var(--mg-red)', borderRadius: 100, transition: 'width 700ms cubic-bezier(0.2, 0.8, 0.2, 1)' }} />
              <div style={{ position: 'absolute', left: '50%', top: -3, bottom: -3, width: 2, background: 'var(--mg-text-2)' }} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="mg-btn ghost" style={{ flex: 1 }} onClick={onClose}>Recusar</button>
          <button className="mg-btn" style={{ flex: 1.4, background: ok ? 'var(--mg-primary)' : 'var(--mg-card-2)', color: ok ? '#0F0F0F' : 'var(--mg-text-2)' }} onClick={onClose}>
            Aceitar oferta
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Corrida, TripAnalysis, PLATFORMS });
