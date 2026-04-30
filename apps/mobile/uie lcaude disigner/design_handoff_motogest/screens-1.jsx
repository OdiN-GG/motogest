// MotoGest — Onboarding + Dashboard

function Onboarding({ onDone }) {
  const [idx, setIdx] = React.useState(0);
  const slides = [
    {
      icon: <IcGauge size={72} stroke={1.4} />,
      kicker: 'Bem-vindo',
      title: 'Sua moto, sob controle.',
      body: 'Acompanhe consumo, ganhos e manutenção em um só lugar — feito por entregador, para entregador.',
      hue: '#FF5E1A',
    },
    {
      icon: <IcRoute size={72} stroke={1.4} />,
      kicker: 'Cada corrida',
      title: 'Vale a pena ou não?',
      body: 'Antes de aceitar, o MotoGest analisa R$/km e te avisa se está abaixo da sua média.',
      hue: '#2ECC71',
    },
    {
      icon: <IcTarget size={72} stroke={1.4} />,
      kicker: 'Suas metas',
      title: 'Mais ganho, menos custo.',
      body: 'Defina metas semanais, monitore despesas e veja seu progresso em tempo real.',
      hue: '#FFB020',
    },
  ];

  const s = slides[idx];

  return (
    <div className="mg-screen" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 54 }} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px 20px' }}>
        <button onClick={onDone}
          style={{ background: 'none', border: 'none', color: 'var(--mg-text-3)', fontFamily: 'var(--mg-sans)', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
          Pular
        </button>
      </div>

      <div key={idx} className="mg-fade-in"
           style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px', textAlign: 'center' }}>

        <div style={{ position: 'relative', width: 200, height: 200, display: 'grid', placeItems: 'center', marginBottom: 40 }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: `radial-gradient(circle, ${s.hue}33 0%, transparent 65%)`,
          }} />
          <div className="mg-pulse" style={{
            position: 'absolute', width: 140, height: 140, borderRadius: '50%',
            border: `1px solid ${s.hue}44`,
          }} />
          <div style={{
            width: 116, height: 116, borderRadius: '50%',
            background: 'var(--mg-card)', border: `1.5px solid ${s.hue}`,
            display: 'grid', placeItems: 'center', color: s.hue,
            boxShadow: `0 0 40px ${s.hue}55`,
          }}>
            {s.icon}
          </div>
        </div>

        <Stagger start={120} delay={80}>
          <div className="mg-label" style={{ marginBottom: 14, color: s.hue }}>{s.kicker}</div>
          <h1 className="mg-h1" style={{ fontSize: 38, margin: '0 0 18px', maxWidth: 320 }}>
            {s.title}
          </h1>
          <p className="mg-body" style={{ maxWidth: 300, margin: 0, fontSize: 15 }}>{s.body}</p>
        </Stagger>
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', padding: '24px 0' }}>
        {slides.map((_, i) => (
          <div key={i} style={{
            width: i === idx ? 26 : 6, height: 6, borderRadius: 100,
            background: i === idx ? 'var(--mg-primary)' : 'var(--mg-border-2)',
            transition: 'all 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }} />
        ))}
      </div>

      <div style={{ padding: '0 24px 36px' }}>
        <button className="mg-btn"
          onClick={() => idx < slides.length - 1 ? setIdx(idx + 1) : onDone()}>
          {idx < slides.length - 1 ? 'Continuar' : 'Começar'}
          <IcArrowR size={18} />
        </button>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent, sub }) {
  return (
    <div className="mg-card" style={{ padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--mg-text-3)' }}>
        <span style={{ color: accent || 'var(--mg-text-2)' }}>{icon}</span>
        <span className="mg-label" style={{ letterSpacing: '0.05em' }}>{label}</span>
      </div>
      <div className="mg-num" style={{ fontSize: 24, marginTop: 8, color: accent || 'var(--mg-text)' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Dashboard({ onNav, onStartRace }) {
  const kml = useCountUp(38.4, { duration: 1200, decimals: 1 });

  const days = [
    { d: 'S', v: 142 }, { d: 'T', v: 198 }, { d: 'Q', v: 167 },
    { d: 'Q', v: 224 }, { d: 'S', v: 289 }, { d: 'S', v: 312 }, { d: 'D', v: 247 },
  ];
  const max = Math.max(...days.map(d => d.v));
  const [picked, setPicked] = React.useState(6);

  return (
    <div className="mg-scroll" style={{ paddingTop: 54, paddingBottom: 100 }}>
      <style>{`@keyframes mgGrowBar { from { transform: scaleY(0); } to { transform: scaleY(1); } }`}</style>
      <Stagger delay={70}>
        <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="mg-label" style={{ marginBottom: 6 }}>Quarta · 29 abr</div>
            <h1 className="mg-h1" style={{ fontSize: 30, margin: 0 }}>Bom dia, Lucas</h1>
          </div>
          <button className="mg-icon-btn" style={{ position: 'relative' }}>
            <IcBell size={18} />
            <span style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: '50%', background: 'var(--mg-red)', border: '2px solid var(--mg-card)' }} />
          </button>
        </div>

        <div style={{ padding: '12px 20px 0' }}>
          <Pressable onClick={() => onNav('abastecimento')}>
            <div className="mg-card pressable" style={{ padding: 22, position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: -40, right: -40, width: 200, height: 200,
                borderRadius: '50%', background: 'radial-gradient(circle, var(--mg-primary-glow) 0%, transparent 60%)',
              }} />
              <div style={{ position: 'relative' }}>
                <div className="mg-label">Consumo médio</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
                  <span className="mg-num" style={{ fontSize: 64, color: 'var(--mg-primary)', lineHeight: 1 }}>
                    {kml}
                  </span>
                  <span style={{ fontSize: 18, color: 'var(--mg-text-2)', fontWeight: 500 }}>km/L</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
                  <span className="mg-badge ok"><IcTrend size={12} /> +2.1 vs mês anterior</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18 }}>
                  <div className="mg-body" style={{ fontSize: 12 }}>Honda CG 160 · Placa MNX-2K47</div>
                  <IcChevR size={16} stroke={2} />
                </div>
              </div>
            </div>
          </Pressable>
        </div>

        <div style={{ padding: '14px 20px 0' }}>
          <Pressable onClick={() => onNav('manutencao')}>
            <div className="mg-card pressable" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center', borderColor: 'var(--mg-yellow)' }}>
              <div className="mg-pulse" style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'var(--mg-yellow-soft)', display: 'grid', placeItems: 'center', color: 'var(--mg-yellow)',
              }}>
                <IcWrench size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--mg-text)' }}>Troca de óleo em breve</div>
                <div style={{ fontSize: 12, color: 'var(--mg-text-2)', marginTop: 2 }}>180 km restantes</div>
              </div>
              <IcChevR size={16} />
            </div>
          </Pressable>
        </div>

        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <div>
              <div className="mg-label">Ganhos · 7 dias</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                <span className="mg-num" style={{ fontSize: 28 }}>{brlShort(days[picked].v)}</span>
                <span style={{ fontSize: 12, color: 'var(--mg-text-3)' }}>{['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'][picked]}</span>
              </div>
            </div>
            <button onClick={() => onNav('ganhos')} className="mg-chip">Ver tudo <IcChevR size={12} /></button>
          </div>
          <div className="mg-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 130 }}>
              {days.map((day, i) => {
                const h = (day.v / max) * 100;
                const active = i === picked;
                return (
                  <button key={i} onClick={() => setPicked(i)} style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                    background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  }}>
                    <div style={{
                      width: '100%', height: `${h}%`,
                      background: active ? 'var(--mg-primary)' : 'var(--mg-border-2)',
                      borderRadius: 6,
                      transition: 'all 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                      animation: `mgGrowBar 800ms cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 60}ms both`,
                      transformOrigin: 'bottom',
                    }} />
                    <span style={{ fontSize: 10, color: active ? 'var(--mg-primary)' : 'var(--mg-text-3)', fontWeight: active ? 600 : 500 }}>{day.d}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <StatCard icon={<IcCoin size={16} />} label="Hoje" value={brlShort(247)} accent="var(--mg-green)" />
          <StatCard icon={<IcRoute size={16} />} label="Corridas" value={String(14)} accent="var(--mg-primary)" />
          <StatCard icon={<IcFuel size={16} />} label="Combustível" value={brlShort(38)} accent="var(--mg-text)" sub="3.2L hoje" />
          <StatCard icon={<IcGauge size={16} />} label="Distância" value="124 km" accent="var(--mg-text)" />
        </div>

        <div style={{ padding: '24px 20px 0' }}>
          <button className="mg-btn" onClick={onStartRace}>
            <IcPlay size={16} /> Iniciar corrida
          </button>
        </div>
      </Stagger>
    </div>
  );
}

Object.assign(window, { Onboarding, Dashboard, StatCard });
