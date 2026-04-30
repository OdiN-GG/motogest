// MotoGest — Abastecimento + Manutenção

function Abastecimento({ onBack, onSave }) {
  const [liters, setLiters] = React.useState('8.5');
  const [price, setPrice] = React.useState('5.49');
  const [km, setKm] = React.useState('14328');
  const lastKm = 14000;
  const lastLiters = 8.2;

  const total = (parseFloat(liters) || 0) * (parseFloat(price) || 0);
  const distance = (parseFloat(km) || 0) - lastKm;
  const calculatedKmL = distance > 0 && lastLiters > 0 ? distance / lastLiters : 0;

  const [saving, setSaving] = React.useState(false);
  const submit = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); onSave(); }, 800);
  };

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Novo abastecimento</div>
        <div style={{ width: 38 }} />
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 120 }}>
        <Stagger delay={70}>
          {/* live km/L preview */}
          <div style={{ padding: '12px 20px 0' }}>
            <div className="mg-card" style={{ padding: 22, textAlign: 'center', position: 'relative', overflow: 'hidden', background: 'var(--mg-primary-soft)', borderColor: 'var(--mg-primary)' }}>
              <div className="mg-label" style={{ color: 'var(--mg-primary)' }}>Consumo neste tanque</div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginTop: 6 }}>
                <span className="mg-num" style={{ fontSize: 56, color: 'var(--mg-primary)', lineHeight: 1 }}>
                  {calculatedKmL > 0 ? calculatedKmL.toFixed(1) : '—'}
                </span>
                <span style={{ fontSize: 16, color: 'var(--mg-text-2)', fontWeight: 500 }}>km/L</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--mg-text-3)', marginTop: 8 }}>
                {distance > 0 ? `${distance} km rodados desde o último` : 'Informe a quilometragem'}
              </div>
            </div>
          </div>

          {/* form */}
          <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Litros" suffix="L" value={liters} onChange={setLiters} />
            <Field label="Preço por litro" prefix="R$" value={price} onChange={setPrice} />
            <Field label="Quilometragem atual" suffix="km" value={km} onChange={setKm} />

            {/* fuel type segmented */}
            <div>
              <div className="mg-label" style={{ marginBottom: 8 }}>Tipo de combustível</div>
              <div className="mg-seg">
                <button className="active">Gasolina</button>
                <button>Etanol</button>
                <button>Aditivada</button>
              </div>
            </div>

            {/* total summary */}
            <div className="mg-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mg-label">Total a pagar</div>
                <div className="mg-num" style={{ fontSize: 26, marginTop: 4 }}>{brl(total)}</div>
              </div>
              <IcFuel size={32} stroke={1.4} />
            </div>
          </div>
        </Stagger>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 20px 36px', background: 'linear-gradient(to top, var(--mg-bg) 60%, transparent)' }}>
        <button className="mg-btn" onClick={submit} disabled={saving}>
          {saving ? 'Salvando…' : <><IcCheck size={16} /> Registrar abastecimento</>}
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, prefix, suffix }) {
  return (
    <div>
      <div className="mg-label" style={{ marginBottom: 8 }}>{label}</div>
      <div style={{ position: 'relative' }}>
        {prefix && <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--mg-text-3)', fontSize: 16 }}>{prefix}</span>}
        <input className="mg-input" inputMode="decimal" value={value} onChange={e => onChange(e.target.value)}
               style={{ paddingLeft: prefix ? 44 : 16, paddingRight: suffix ? 44 : 16 }} />
        {suffix && <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--mg-text-3)', fontSize: 14 }}>{suffix}</span>}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
function Manutencao({ onBack }) {
  const [openId, setOpenId] = React.useState('oil');

  const items = [
    { id: 'oil', name: 'Troca de óleo', urgency: 'soon', icon: <IcWrench size={18} />,
      remaining: 180, total: 3000, last: '14 mar', km: '11.020 km',
      detail: 'Use 10W-30 mineral. Custa em média R$ 65 com filtro.' },
    { id: 'tire', name: 'Pneu traseiro', urgency: 'now', icon: <IcAlert size={18} />,
      remaining: -120, total: 15000, last: '12 nov', km: '13.880 km',
      detail: 'Sulco abaixo de 1.6mm — risco em piso molhado. Trocar antes da próxima corrida.' },
    { id: 'belt', name: 'Corrente', urgency: 'ok', icon: <IcCog size={18} />,
      remaining: 4200, total: 8000, last: '08 fev', km: '12.140 km',
      detail: 'Lubrificar a cada 500 km. Próxima troca em ~4.200 km.' },
    { id: 'brake', name: 'Pastilha de freio', urgency: 'soon', icon: <IcShield size={18} />,
      remaining: 620, total: 5000, last: '20 jan', km: '11.860 km',
      detail: 'Espessura mínima 2mm. Inspecionar visualmente toda semana.' },
    { id: 'spark', name: 'Vela', urgency: 'ok', icon: <IcSpark size={18} />,
      remaining: 6800, total: 10000, last: '03 dez', km: '11.500 km',
      detail: 'Substituir junto com a próxima troca de óleo se possível.' },
  ];

  const urg = (u) => u === 'now' ? { c: 'danger', label: 'Trocar já', color: 'var(--mg-red)' }
                  : u === 'soon' ? { c: 'warn', label: 'Em breve', color: 'var(--mg-yellow)' }
                  : { c: 'ok', label: 'Em dia', color: 'var(--mg-green)' };

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={onBack}><IcArrowL size={18} /></div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Manutenção</div>
        <div className="mg-icon-btn"><IcPlus size={16} /></div>
      </div>

      <div className="mg-scroll" style={{ top: 100, paddingBottom: 100 }}>
        <Stagger delay={70}>
          {/* summary */}
          <div style={{ padding: '12px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <SummaryStat n={1} label="Urgentes" color="var(--mg-red)" />
            <SummaryStat n={2} label="Em breve" color="var(--mg-yellow)" />
            <SummaryStat n={2} label="Em dia" color="var(--mg-green)" />
          </div>

          <div style={{ padding: '20px 20px 0' }}>
            <div className="mg-label" style={{ marginBottom: 12 }}>Itens monitorados · {items.length}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {items.map(it => {
                const open = it.id === openId;
                const u = urg(it.urgency);
                const pct = Math.max(0, Math.min(100, (it.remaining / it.total) * 100));
                return (
                  <div key={it.id} className="mg-card" style={{
                    overflow: 'hidden',
                    borderColor: open ? u.color : 'var(--mg-border)',
                    transition: 'border-color 200ms ease',
                  }}>
                    <button onClick={() => setOpenId(open ? null : it.id)} style={{
                      width: '100%', textAlign: 'left', background: 'none', border: 'none',
                      padding: 16, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', color: 'var(--mg-text)',
                    }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 12,
                        background: `var(--mg-${u.c === 'ok' ? 'green' : u.c === 'warn' ? 'yellow' : 'red'}-soft)`,
                        color: u.color, display: 'grid', placeItems: 'center', flexShrink: 0,
                      }}>{it.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500, fontSize: 14 }}>
                          {it.name}
                          <span className={`mg-badge ${u.c}`}>{u.label}</span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--mg-text-3)', marginTop: 4 }}>
                          {it.remaining < 0 ? `${Math.abs(it.remaining)} km vencido` : `${it.remaining.toLocaleString('pt-BR')} km restantes`}
                        </div>
                      </div>
                      <div style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 220ms', color: 'var(--mg-text-3)' }}>
                        <IcChevD size={16} />
                      </div>
                    </button>

                    {open && (
                      <div className="mg-fade-in" style={{ padding: '0 16px 16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--mg-text-3)', marginBottom: 6 }}>
                          <span>{it.km} última</span>
                          <span>Próx. em {it.total.toLocaleString('pt-BR')} km</span>
                        </div>
                        <div className="mg-bar" style={{ marginBottom: 12 }}>
                          <div className="fill" style={{
                            width: pct + '%',
                            background: u.color,
                          }} />
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--mg-text-2)', lineHeight: 1.5, marginBottom: 12 }}>
                          {it.detail}
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="mg-btn ghost" style={{ flex: 1, padding: '12px 14px', fontSize: 13 }}>
                            <IcEdit size={14} /> Editar
                          </button>
                          <button className="mg-btn" style={{ flex: 1, padding: '12px 14px', fontSize: 13 }}>
                            <IcCheck size={14} /> Marcar feito
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

function SummaryStat({ n, label, color }) {
  return (
    <div className="mg-card" style={{ padding: 14, textAlign: 'center' }}>
      <div className="mg-num" style={{ fontSize: 28, color, lineHeight: 1 }}>{n}</div>
      <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 6, fontWeight: 500 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { Abastecimento, Manutencao });
