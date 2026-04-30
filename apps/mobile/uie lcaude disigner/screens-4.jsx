// MotoGest — Ganhos + Relatório

function Ganhos({ onBack }) {
  const [period, setPeriod] = React.useState('week');
  const totals = { day: 247, week: 1579, month: 6320 };
  const totalAnim = useCountUp(totals[period], { duration: 800, key: period });

  const days = [
    { d: 'Seg', v: 142 }, { d: 'Ter', v: 198 }, { d: 'Qua', v: 167 },
    { d: 'Qui', v: 224 }, { d: 'Sex', v: 289 }, { d: 'Sáb', v: 312 }, { d: 'Dom', v: 247 },
  ];
  const max = Math.max(...days.map(d => d.v));
  const [picked, setPicked] = React.useState(5);

  const platforms = [
    { name: 'iFood', color: '#EA1D2C', val: 712, runs: 38 },
    { name: 'Rappi', color: '#FF7235', val: 398, runs: 19 },
    { name: '99', color: '#FFD500', val: 284, runs: 14 },
    { name: 'Uber', color: '#E5E5E5', val: 185, runs: 8 },
  ];
  const totalP = platforms.reduce((a, b) => a + b.val, 0);

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Ganhos</div>
        <div className="mg-icon-btn"><IcCal size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 100 }}>
        <Stagger delay={70}>
          {/* segmented */}
          <div style={{ padding: '12px 20px 0' }}>
            <div className="mg-seg">
              <button className={period === 'day' ? 'active' : ''} onClick={() => setPeriod('day')}>Hoje</button>
              <button className={period === 'week' ? 'active' : ''} onClick={() => setPeriod('week')}>Semana</button>
              <button className={period === 'month' ? 'active' : ''} onClick={() => setPeriod('month')}>Mês</button>
            </div>
          </div>

          {/* total */}
          <div style={{ padding: '20px 20px 0', textAlign: 'center' }}>
            <div className="mg-label">Total no período</div>
            <div className="mg-num" style={{ fontSize: 64, color: 'var(--mg-green)', lineHeight: 1, marginTop: 8 }}>
              R$ {totalAnim}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14 }}>
              <span className="mg-badge ok"><IcTrend size={12} /> +18% vs anterior</span>
              <span className="mg-badge primary">79 corridas</span>
            </div>
          </div>

          {/* big bar chart */}
          <div style={{ padding: '24px 20px 0' }}>
            <div className="mg-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <div className="mg-label">Distribuição diária</div>
                <div style={{ fontSize: 11, color: 'var(--mg-primary)' }}>Toque para detalhes</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 160 }}>
                {days.map((day, i) => {
                  const h = (day.v / max) * 100;
                  const active = i === picked;
                  return (
                    <button key={i} onClick={() => setPicked(i)} style={{
                      flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                    }}>
                      <span style={{ fontSize: 10, color: 'var(--mg-text-3)', fontWeight: 500 }}>
                        {active ? brlShort(day.v) : ''}
                      </span>
                      <div style={{
                        width: '100%', height: `${h}%`,
                        background: active ? 'var(--mg-primary)' : 'var(--mg-border-2)',
                        borderRadius: 6,
                        transition: 'all 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                        animation: `mgGrowBar 800ms cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 60}ms both`,
                        transformOrigin: 'bottom',
                      }} />
                      <span style={{ fontSize: 11, color: active ? 'var(--mg-primary)' : 'var(--mg-text-3)', fontWeight: active ? 600 : 500 }}>{day.d}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* platform breakdown */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-label" style={{ marginBottom: 12 }}>Por plataforma</div>
            <div className="mg-card" style={{ padding: 16 }}>
              {platforms.map((p, i) => {
                const pct = (p.val / totalP) * 100;
                return (
                  <div key={p.name} style={{ padding: '10px 0', borderBottom: i < platforms.length - 1 ? '1px solid var(--mg-border)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
                        <span style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                        <span style={{ fontSize: 11, color: 'var(--mg-text-3)' }}>{p.runs} corridas</span>
                      </div>
                      <span className="mg-num" style={{ fontSize: 16, color: 'var(--mg-green)' }}>{brlShort(p.val)}</span>
                    </div>
                    <div className="mg-bar" style={{ height: 4 }}>
                      <div className="fill" style={{ width: pct + '%', background: p.color, transitionDelay: (i * 80) + 'ms' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* expense / net */}
          <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="mg-card" style={{ padding: 14 }}>
              <div className="mg-label">Despesas</div>
              <div className="mg-num" style={{ fontSize: 22, marginTop: 6, color: 'var(--mg-red)' }}>−{brlShort(284)}</div>
              <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 4 }}>Combust. + manut.</div>
            </div>
            <div className="mg-card" style={{ padding: 14, background: 'var(--mg-green-soft)', borderColor: 'var(--mg-green)' }}>
              <div className="mg-label" style={{ color: 'var(--mg-green)' }}>Líquido</div>
              <div className="mg-num" style={{ fontSize: 22, marginTop: 6, color: 'var(--mg-green)' }}>{brlShort(1295)}</div>
              <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 4 }}>82% do bruto</div>
            </div>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
function Relatorio({ onBack }) {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const [m, setM] = React.useState(3); // abr

  const data = {
    bruto: 6320, liquido: 5180, combust: 480, manut: 220, outros: 440,
    corridas: 312, km: 2840, kml: 38.4, rkm: 2.22,
  };
  const bruto = useCountUp(data.bruto, { duration: 1100, key: m });

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Relatório mensal</div>
        <div className="mg-icon-btn"><IcDoc size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 100 }}>
        <Stagger delay={70}>
          {/* month picker */}
          <div style={{ padding: '12px 20px 0' }}>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 4 }}>
              {months.map((mo, i) => (
                <button key={i} onClick={() => setM(i)}
                  className={'mg-chip' + (i === m ? ' active' : '')}
                  style={{ minWidth: 60, justifyContent: 'center' }}>
                  {mo}
                </button>
              ))}
            </div>
          </div>

          {/* hero */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-card" style={{ padding: 24, textAlign: 'center' }}>
              <div className="mg-label">Faturamento bruto · {months[m]}/26</div>
              <div className="mg-num" style={{ fontSize: 56, marginTop: 8, color: 'var(--mg-text)' }}>R$ {bruto}</div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14 }}>
                <span className="mg-badge ok"><IcTrend size={12} /> +12.4% MoM</span>
                <span className="mg-badge primary">Melhor do trimestre</span>
              </div>
            </div>
          </div>

          {/* breakdown */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-label" style={{ marginBottom: 12 }}>Despesas</div>
            <div className="mg-card" style={{ padding: 16 }}>
              {[
                { l: 'Combustível', v: data.combust, c: 'var(--mg-primary)' },
                { l: 'Manutenção', v: data.manut, c: 'var(--mg-yellow)' },
                { l: 'Outros (IPVA, seguro)', v: data.outros, c: 'var(--mg-text-2)' },
              ].map((row, i, arr) => {
                const pct = (row.v / (data.combust + data.manut + data.outros)) * 100;
                return (
                  <div key={i} style={{ padding: '10px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--mg-border)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontSize: 14 }}>{row.l}</span>
                      <span className="mg-num" style={{ fontSize: 15, color: 'var(--mg-red)' }}>−{brlShort(row.v)}</span>
                    </div>
                    <div className="mg-bar" style={{ height: 4 }}>
                      <div className="fill" style={{ width: pct + '%', background: row.c }} />
                    </div>
                  </div>
                );
              })}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, marginTop: 8, borderTop: '1px solid var(--mg-border)' }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Lucro líquido</span>
                <span className="mg-num" style={{ fontSize: 22, color: 'var(--mg-green)' }}>{brlShort(data.liquido)}</span>
              </div>
            </div>
          </div>

          {/* operational stats */}
          <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <StatCard icon={<IcRoute size={14} />} label="Corridas" value={data.corridas.toString()} accent="var(--mg-text)" />
            <StatCard icon={<IcGauge size={14} />} label="Km rodados" value={data.km.toLocaleString('pt-BR')} accent="var(--mg-text)" />
            <StatCard icon={<IcFuel size={14} />} label="Consumo" value={data.kml.toFixed(1) + ' km/L'} accent="var(--mg-primary)" />
            <StatCard icon={<IcCoin size={14} />} label="R$/km" value={'R$ ' + data.rkm.toFixed(2)} accent="var(--mg-green)" />
          </div>

          {/* export CTA */}
          <div style={{ padding: '24px 20px 0' }}>
            <button className="mg-btn ghost"><IcDoc size={16} /> Exportar PDF</button>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

Object.assign(window, { Ganhos, Relatorio });
