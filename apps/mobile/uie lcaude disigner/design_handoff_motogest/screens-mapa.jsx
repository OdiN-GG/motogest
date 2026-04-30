// MotoGest — Mapa: postos, oficinas, acessórios

function Mapa({ onBack }) {
  const [cat, setCat] = React.useState('postos');
  const [selected, setSelected] = React.useState(null);

  const data = {
    postos: [
      { id: 1, name: 'Shell Augusta', dist: 0.8, x: 32, y: 38, price: 5.49, promo: '-R$ 0,12 hoje', tag: 'Mais barato', tagColor: 'var(--mg-green)', sub: 'Gasolina comum · atualizado há 2h' },
      { id: 2, name: 'Posto Ipiranga 24h', dist: 1.2, x: 58, y: 28, price: 5.59, promo: 'Pague com app: -3%', tag: '24h', tagColor: 'var(--mg-primary)', sub: 'Gasolina comum · atualizado há 1h' },
      { id: 3, name: 'Petrobras BR', dist: 2.1, x: 70, y: 60, price: 5.62, promo: null, tag: null, tagColor: null, sub: 'Gasolina comum · atualizado há 5h' },
      { id: 4, name: 'Ale Centro', dist: 2.6, x: 22, y: 70, price: 5.55, promo: 'Combo lava+abastece', tag: null, tagColor: null, sub: 'Gasolina comum · atualizado há 3h' },
    ],
    oficinas: [
      { id: 1, name: 'MotoCenter Augusta', dist: 0.6, x: 35, y: 42, rating: 4.8, reviews: 312, promo: '20% off troca de óleo', tag: 'Recomendado', tagColor: 'var(--mg-primary)', sub: 'Honda · Yamaha · aberta agora' },
      { id: 2, name: 'Garagem do Tião', dist: 1.5, x: 62, y: 32, rating: 4.6, reviews: 187, promo: 'Diagnóstico grátis', tag: 'Promoção', tagColor: 'var(--mg-green)', sub: 'Geral · fecha às 19h' },
      { id: 3, name: 'Speed Motos', dist: 2.8, x: 70, y: 72, rating: 4.4, reviews: 98, promo: null, tag: null, tagColor: null, sub: 'Suspensão · freios · fecha às 18h' },
    ],
    acessorios: [
      { id: 1, name: 'Lojão das Motos', dist: 1.1, x: 40, y: 35, rating: 4.7, reviews: 524, promo: 'Capacete a partir de R$ 189', tag: 'Black Friday', tagColor: 'var(--mg-red)', sub: 'Capacetes · luvas · jaquetas' },
      { id: 2, name: 'Mototech Acessórios', dist: 1.8, x: 65, y: 50, rating: 4.5, reviews: 213, promo: '10% off em mochilas térmicas', tag: 'Entregador', tagColor: 'var(--mg-primary)', sub: 'Equipamento para delivery' },
      { id: 3, name: 'Capacetaria SP', dist: 3.2, x: 28, y: 65, rating: 4.9, reviews: 891, promo: 'Frete grátis acima de R$ 200', tag: null, tagColor: null, sub: 'Capacetes premium' },
    ],
  };

  const items = data[cat];
  const cats = [
    { id: 'postos', label: 'Postos', icon: <IcFuel size={14} /> },
    { id: 'oficinas', label: 'Oficinas', icon: <IcWrench size={14} /> },
    { id: 'acessorios', label: 'Acessórios', icon: <IcShield size={14} /> },
  ];

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Perto de você</div>
        <div className="mg-icon-btn"><IcMap size={16} /></div>
      </div>

      {/* category tabs */}
      <div style={{ padding: '8px 20px 12px', display: 'flex', gap: 8 }}>
        {cats.map(c => (
          <button key={c.id} onClick={() => { setCat(c.id); setSelected(null); }}
            className={'mg-chip' + (cat === c.id ? ' active' : '')}
            style={{ flex: 1, justifyContent: 'center' }}>
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {/* faux map */}
      <div style={{ position: 'absolute', top: 152, left: 16, right: 16, height: 280, borderRadius: 20, overflow: 'hidden', border: '1px solid var(--mg-border)' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #0E1418 0%, #14191F 100%)',
          backgroundImage: `
            linear-gradient(rgba(255,94,26,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,94,26,0.06) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, rgba(255,94,26,0.12) 0%, transparent 50%)
          `,
          backgroundSize: '32px 32px, 32px 32px, 100% 100%',
        }} />
        {/* roads */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,55 Q30,45 50,50 T100,42" stroke="#2A3038" strokeWidth="1.2" fill="none" />
          <path d="M40,0 Q42,30 50,50 T55,100" stroke="#2A3038" strokeWidth="1" fill="none" />
          <path d="M0,80 L100,75" stroke="#252A30" strokeWidth="0.8" fill="none" />
          <path d="M20,0 L25,100" stroke="#252A30" strokeWidth="0.8" fill="none" />
        </svg>

        {/* user pin (center) */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <div className="mg-pulse" style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: '1.5px solid var(--mg-primary)', opacity: 0.5 }} />
          <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--mg-primary)', border: '2px solid #fff', boxShadow: '0 0 12px var(--mg-primary)' }} />
        </div>

        {/* place pins */}
        {items.map(p => {
          const sel = selected === p.id;
          return (
            <button key={p.id} onClick={() => setSelected(p.id)} style={{
              position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -100%)',
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            }}>
              <div style={{
                background: sel ? 'var(--mg-primary)' : 'var(--mg-card)',
                color: sel ? '#0F0F0F' : 'var(--mg-text)',
                border: `1.5px solid ${sel ? 'var(--mg-primary)' : 'var(--mg-border-2)'}`,
                padding: '5px 9px', borderRadius: 100,
                display: 'flex', alignItems: 'center', gap: 5,
                fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
                boxShadow: sel ? '0 6px 18px var(--mg-primary-glow)' : '0 2px 8px rgba(0,0,0,0.5)',
                transform: sel ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 200ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}>
                {cat === 'postos' ? `R$ ${p.price.toFixed(2)}` : `★ ${p.rating}`}
              </div>
              <div style={{
                width: 0, height: 0, margin: '0 auto',
                borderLeft: '5px solid transparent', borderRight: '5px solid transparent',
                borderTop: `7px solid ${sel ? 'var(--mg-primary)' : 'var(--mg-border-2)'}`,
              }} />
            </button>
          );
        })}

        {/* compass / zoom controls */}
        <div style={{ position: 'absolute', right: 10, top: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(15,15,15,0.85)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', color: 'var(--mg-text-2)', border: '1px solid var(--mg-border)', fontSize: 14 }}>+</div>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(15,15,15,0.85)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', color: 'var(--mg-text-2)', border: '1px solid var(--mg-border)', fontSize: 14 }}>−</div>
        </div>
      </div>

      {/* list / detail */}
      <div className="mg-scroll" style={{ top: 448, paddingBottom: 100 }}>
        <div style={{ padding: '0 20px' }}>
          <div className="mg-label" style={{ marginBottom: 10 }}>
            {items.length} {cat === 'postos' ? 'postos' : cat === 'oficinas' ? 'oficinas' : 'lojas'} num raio de 5km
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map(p => {
              const sel = selected === p.id;
              return (
                <div key={p.id} className="mg-card pressable" onClick={() => setSelected(p.id)} style={{
                  padding: 14, cursor: 'pointer',
                  borderColor: sel ? 'var(--mg-primary)' : 'var(--mg-border)',
                  background: sel ? 'var(--mg-primary-soft)' : 'var(--mg-card)',
                  transition: 'all 200ms ease',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                      background: 'var(--mg-card-2)', color: 'var(--mg-primary)',
                      display: 'grid', placeItems: 'center',
                    }}>
                      {cat === 'postos' ? <IcFuel size={18} /> : cat === 'oficinas' ? <IcWrench size={18} /> : <IcShield size={18} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</span>
                        {p.tag && <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 100, background: p.tagColor + '22', color: p.tagColor }}>{p.tag}</span>}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 3 }}>{p.sub}</div>
                      {p.promo && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8, fontSize: 12, color: 'var(--mg-green)', fontWeight: 500 }}>
                          <IcSpark size={11} /> {p.promo}
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      {cat === 'postos'
                        ? <div className="mg-num" style={{ fontSize: 18, color: 'var(--mg-primary)' }}>R$ {p.price.toFixed(2)}</div>
                        : <div style={{ fontSize: 14, fontWeight: 600 }}>★ {p.rating}</div>
                      }
                      <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 2 }}>{p.dist} km</div>
                    </div>
                  </div>
                  {sel && (
                    <div className="mg-fade-in" style={{ display: 'flex', gap: 8, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--mg-border)' }}>
                      <button className="mg-btn ghost" style={{ flex: 1, padding: '10px 14px', fontSize: 13 }}>
                        <IcInfo size={14} /> Detalhes
                      </button>
                      <button className="mg-btn" style={{ flex: 1, padding: '10px 14px', fontSize: 13 }}>
                        <IcRoute size={14} /> Traçar rota
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* report price (postos only) */}
          {cat === 'postos' && (
            <button className="mg-btn ghost" style={{ marginTop: 16, padding: '14px 18px', fontSize: 13 }}>
              <IcPlus size={14} /> Reportar preço de outro posto
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Mapa });
