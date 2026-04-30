// MotoGest — Metas + Perfil da Moto

function Metas({ onBack }) {
  const [editing, setEditing] = React.useState(null);

  const goals = [
    { id: 'earn', label: 'Ganho semanal', icon: <IcCoin size={18} />, current: 1579, target: 2000, format: brlShort, suffix: '', color: 'var(--mg-green)' },
    { id: 'kml', label: 'Consumo médio', icon: <IcGauge size={18} />, current: 38.4, target: 42, format: (v) => v.toFixed(1), suffix: ' km/L', color: 'var(--mg-primary)' },
    { id: 'runs', label: 'Corridas / dia', icon: <IcRoute size={18} />, current: 14, target: 18, format: (v) => Math.round(v), suffix: '', color: 'var(--mg-yellow)' },
    { id: 'save', label: 'Economia mensal', icon: <IcTarget size={18} />, current: 380, target: 600, format: brlShort, suffix: '', color: '#9B5CFF' },
  ];

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Minhas metas</div>
        <div className="mg-icon-btn"><IcPlus size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 100 }}>
        <Stagger delay={70}>
          {/* hero / motivational */}
          <div style={{ padding: '12px 20px 0' }}>
            <div className="mg-card" style={{ padding: 22, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: -30, top: -30, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, var(--mg-primary-glow) 0%, transparent 60%)' }} />
              <div style={{ position: 'relative' }}>
                <div className="mg-label">Esta semana</div>
                <h2 className="mg-h1" style={{ fontSize: 24, margin: '8px 0 4px', maxWidth: 240, lineHeight: 1.1 }}>
                  Você está a R$ 421 da meta.
                </h2>
                <div className="mg-body" style={{ fontSize: 13 }}>
                  Faltam 2 dias úteis. Em média você ganha R$ 220/dia.
                </div>
              </div>
            </div>
          </div>

          {/* goals */}
          <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {goals.map(g => {
              const pct = Math.min(100, (g.current / g.target) * 100);
              const open = editing === g.id;
              return (
                <div key={g.id} className="mg-card" style={{ padding: 18, position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12,
                      background: g.color + '22', color: g.color, display: 'grid', placeItems: 'center',
                    }}>{g.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div className="mg-label">{g.label}</div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
                        <span className="mg-num" style={{ fontSize: 22 }}>{g.format(g.current)}{g.suffix}</span>
                        <span style={{ fontSize: 12, color: 'var(--mg-text-3)' }}>de {g.format(g.target)}{g.suffix}</span>
                      </div>
                    </div>
                    <button className="mg-icon-btn" onClick={() => setEditing(open ? null : g.id)}>
                      <IcEdit size={14} />
                    </button>
                  </div>

                  <div style={{ marginTop: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--mg-text-3)', marginBottom: 6 }}>
                      <span>{Math.round(pct)}% concluído</span>
                      <span>{pct >= 100 ? '🎉 Meta batida' : `${g.format(g.target - g.current)}${g.suffix} restantes`}</span>
                    </div>
                    <div className="mg-bar"><div className="fill" style={{ width: pct + '%', background: g.color }} /></div>
                  </div>

                  {open && (
                    <div className="mg-fade-in" style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--mg-border)' }}>
                      <div className="mg-label" style={{ marginBottom: 8 }}>Ajustar meta</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {[0.8, 1, 1.2, 1.5].map(mult => (
                          <button key={mult} className="mg-chip" style={{ flex: 1, justifyContent: 'center' }}>
                            {g.format(g.target * mult)}{g.suffix}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* streak */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 32 }}>🔥</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>12 dias seguidos rodando</div>
                <div style={{ fontSize: 12, color: 'var(--mg-text-3)', marginTop: 2 }}>Maior sequência: 28 dias</div>
              </div>
              <span className="mg-badge primary">+18 XP</span>
            </div>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
function PerfilMoto({ onBack }) {
  const health = 78;
  const healthAnim = useCountUp(health, { duration: 1100 });
  const r = 80, c = 2 * Math.PI * r;

  const docs = [
    { name: 'CRLV 2026', status: 'ok', expiry: 'vence em 10 meses' },
    { name: 'Seguro DPVAT', status: 'ok', expiry: 'vence em 7 meses' },
    { name: 'IPVA 2026', status: 'warn', expiry: '2ª parcela em 12 dias' },
    { name: 'CNH', status: 'ok', expiry: 'vence em 2024 (renovar 2025)' },
  ];

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Minha moto</div>
        <div className="mg-icon-btn"><IcCog size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 100 }}>
        <Stagger delay={70}>
          {/* moto card */}
          <div style={{ padding: '12px 20px 0' }}>
            <div className="mg-card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 16, background: 'var(--mg-card-2)',
                  display: 'grid', placeItems: 'center', color: 'var(--mg-primary)',
                }}>
                  <IcBike size={32} stroke={1.4} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="mg-h1" style={{ fontSize: 22 }}>Honda CG 160</div>
                  <div style={{ fontSize: 13, color: 'var(--mg-text-2)', marginTop: 4 }}>Fan ESDi · 2022 · Vermelha</div>
                  <div style={{ display: 'inline-flex', marginTop: 8, padding: '4px 10px', borderRadius: 6, background: 'var(--mg-card-2)', fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', fontFamily: 'monospace' }}>
                    MNX-2K47
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* health index */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-card" style={{ padding: 24, textAlign: 'center' }}>
              <div className="mg-label" style={{ marginBottom: 14 }}>Índice de saúde</div>
              <div style={{ position: 'relative', width: 200, height: 200, margin: '0 auto' }}>
                <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="100" cy="100" r={r} stroke="var(--mg-border)" strokeWidth="12" fill="none" />
                  <circle cx="100" cy="100" r={r}
                    stroke="var(--mg-green)" strokeWidth="12" fill="none"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={c - (c * health / 100)}
                    style={{ transition: 'stroke-dashoffset 1100ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                  <div>
                    <div className="mg-num" style={{ fontSize: 48, color: 'var(--mg-green)', lineHeight: 1 }}>{healthAnim}</div>
                    <div className="mg-label" style={{ marginTop: 4, color: 'var(--mg-text-3)' }}>de 100</div>
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--mg-text-2)', marginTop: 12, maxWidth: 260, margin: '12px auto 0' }}>
                Boa saúde geral. Atenção ao pneu traseiro e à troca de óleo.
              </div>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--mg-border)' }}>
                <MiniStat label="Hodômetro" value="14.328" suf="km" />
                <div style={{ width: 1, background: 'var(--mg-border)' }} />
                <MiniStat label="Comprada" value="2024" suf="" />
                <div style={{ width: 1, background: 'var(--mg-border)' }} />
                <MiniStat label="Custo/km" value="0.18" suf="R$" />
              </div>
            </div>
          </div>

          {/* documents */}
          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-label" style={{ marginBottom: 12 }}>Documentos</div>
            <div className="mg-card">
              {docs.map((d, i) => (
                <div key={d.name} style={{
                  padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
                  borderBottom: i < docs.length - 1 ? '1px solid var(--mg-border)' : 'none',
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: d.status === 'ok' ? 'var(--mg-green-soft)' : 'var(--mg-yellow-soft)',
                    color: d.status === 'ok' ? 'var(--mg-green)' : 'var(--mg-yellow)',
                    display: 'grid', placeItems: 'center',
                  }}>
                    {d.status === 'ok' ? <IcCheck size={16} /> : <IcAlert size={16} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{d.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 2 }}>{d.expiry}</div>
                  </div>
                  <IcChevR size={14} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: '20px 20px 0' }}>
            <button className="mg-btn ghost"><IcPlus size={14} /> Adicionar documento</button>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

function MiniStat({ label, value, suf }) {
  return (
    <div style={{ flex: 1, textAlign: 'center' }}>
      <div className="mg-num" style={{ fontSize: 17 }}>{value}<span style={{ fontSize: 11, color: 'var(--mg-text-3)', marginLeft: 3 }}>{suf}</span></div>
      <div style={{ fontSize: 10, color: 'var(--mg-text-3)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { Metas, PerfilMoto });
