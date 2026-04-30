// MotoGest — Auth flows: Splash, Login, Cadastro (3 steps), Recuperação

function Splash({ onDone }) {
  React.useEffect(() => { const t = setTimeout(onDone, 1600); return () => clearTimeout(t); }, []);
  return (
    <div className="mg-screen" style={{ display: 'grid', placeItems: 'center', background: 'radial-gradient(circle at 50% 40%, #1A1A1A 0%, #050505 70%)' }}>
      <div className="mg-fade-in" style={{ textAlign: 'center' }}>
        <div className="mg-pulse" style={{
          width: 96, height: 96, borderRadius: 28, margin: '0 auto 20px',
          background: 'var(--mg-primary)', display: 'grid', placeItems: 'center', color: '#0F0F0F',
          boxShadow: '0 12px 40px var(--mg-primary-glow)',
        }}>
          <IcBike size={52} stroke={1.6} />
        </div>
        <div className="mg-h1" style={{ fontSize: 38, letterSpacing: '-0.03em' }}>MotoGest</div>
        <div className="mg-label" style={{ marginTop: 6, color: 'var(--mg-text-3)' }}>Sua moto, sob controle</div>
      </div>
    </div>
  );
}

function Login({ onLogin, onSignup, onForgot }) {
  const [email, setEmail] = React.useState('lucas@email.com');
  const [pwd, setPwd] = React.useState('••••••••');
  const [loading, setLoading] = React.useState(false);
  const submit = () => { setLoading(true); setTimeout(onLogin, 700); };
  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-scroll" style={{ top: 54, paddingBottom: 40 }}>
        <Stagger delay={70}>
          <div style={{ padding: '32px 24px 24px', textAlign: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18, margin: '0 auto 18px',
              background: 'var(--mg-primary)', color: '#0F0F0F',
              display: 'grid', placeItems: 'center',
              boxShadow: '0 8px 24px var(--mg-primary-glow)',
            }}><IcBike size={36} stroke={1.6} /></div>
            <h1 className="mg-h1" style={{ fontSize: 30, margin: '0 0 6px' }}>Bem-vindo de volta</h1>
            <div className="mg-body">Entre para continuar gerenciando sua moto</div>
          </div>

          <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Field label="E-mail" value={email} onChange={setEmail} />
            <Field label="Senha" value={pwd} onChange={setPwd} />
            <button onClick={onForgot} style={{ background: 'none', border: 'none', color: 'var(--mg-primary)', fontSize: 13, fontWeight: 500, alignSelf: 'flex-end', cursor: 'pointer', padding: '4px 0' }}>
              Esqueci minha senha
            </button>
            <button className="mg-btn" onClick={submit} disabled={loading}>
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '20px 24px' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--mg-border)' }} />
            <span style={{ fontSize: 11, color: 'var(--mg-text-3)', letterSpacing: '0.08em' }}>OU</span>
            <div style={{ flex: 1, height: 1, background: 'var(--mg-border)' }} />
          </div>

          <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="mg-btn ghost"><span style={{ fontSize: 18 }}>G</span> Continuar com Google</button>
            <button className="mg-btn ghost"><span style={{ fontSize: 18 }}>􀣺</span> Continuar com Apple</button>
          </div>

          <div style={{ textAlign: 'center', padding: '28px 24px 0', fontSize: 13, color: 'var(--mg-text-2)' }}>
            Ainda não tem conta?{' '}
            <button onClick={onSignup} style={{ background: 'none', border: 'none', color: 'var(--mg-primary)', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>Cadastre-se</button>
          </div>
        </Stagger>
      </div>
    </div>
  );
}

function Cadastro({ onDone, onBack }) {
  const [step, setStep] = React.useState(0);
  const steps = ['Dados', 'Sua moto', 'Metas'];
  const next = () => step < 2 ? setStep(step + 1) : onDone();

  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={() => step === 0 ? onBack() : setStep(step - 1)}><IcArrowL size={18} /></div>
        <div className="mg-label">Passo {step + 1} de 3</div>
        <div style={{ width: 38 }} />
      </div>

      {/* progress */}
      <div style={{ padding: '0 20px 8px', display: 'flex', gap: 6 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 100, background: i <= step ? 'var(--mg-primary)' : 'var(--mg-border-2)', transition: 'background 280ms' }} />
        ))}
      </div>

      <div className="mg-scroll" style={{ top: 124, paddingBottom: 120 }}>
        <div key={step} className="mg-fade-in" style={{ padding: '12px 24px 0' }}>
          <h1 className="mg-h1" style={{ fontSize: 28, margin: '0 0 8px' }}>
            {step === 0 && 'Vamos te conhecer'}
            {step === 1 && 'Cadastre sua moto'}
            {step === 2 && 'Defina suas metas'}
          </h1>
          <div className="mg-body" style={{ marginBottom: 24 }}>
            {step === 0 && 'Suas informações ficam seguras e privadas.'}
            {step === 1 && 'Esses dados ajudam no cálculo de manutenção.'}
            {step === 2 && 'Você pode mudar a qualquer momento.'}
          </div>

          {step === 0 && (
            <Stagger delay={70} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Field label="Nome completo" value="Lucas Andrade" onChange={() => {}} />
              <Field label="E-mail" value="lucas@email.com" onChange={() => {}} />
              <Field label="Celular" value="(11) 9 8765-4321" onChange={() => {}} />
              <Field label="Senha" value="••••••••" onChange={() => {}} />
            </Stagger>
          )}

          {step === 1 && (
            <Stagger delay={70} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <div className="mg-label" style={{ marginBottom: 8 }}>Marca</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Honda','Yamaha','Shineray','Mottu','Suzuki','Outra'].map((b, i) => (
                    <button key={b} className={'mg-chip' + (i === 0 ? ' active' : '')}>{b}</button>
                  ))}
                </div>
              </div>
              <Field label="Modelo" value="CG 160 Fan ESDi" onChange={() => {}} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Field label="Ano" value="2022" onChange={() => {}} />
                <Field label="Placa" value="MNX-2K47" onChange={() => {}} />
              </div>
              <Field label="Quilometragem atual" suffix="km" value="14328" onChange={() => {}} />
              <div>
                <div className="mg-label" style={{ marginBottom: 8 }}>Combustível padrão</div>
                <div className="mg-seg">
                  <button className="active">Gasolina</button>
                  <button>Etanol</button>
                  <button>Flex</button>
                </div>
              </div>
            </Stagger>
          )}

          {step === 2 && (
            <Stagger delay={70} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <div className="mg-label" style={{ marginBottom: 8 }}>Para que você usa a moto?</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { label: 'Trabalho com entregas', sub: 'iFood, Rappi, Uber Eats…', sel: true },
                    { label: 'Transporte de passageiros', sub: 'Uber, 99, inDrive', sel: false },
                    { label: 'Uso pessoal', sub: 'Apenas controle de gastos', sel: false },
                  ].map((opt, i) => (
                    <div key={i} className="mg-card" style={{ padding: 14, borderColor: opt.sel ? 'var(--mg-primary)' : 'var(--mg-border)', background: opt.sel ? 'var(--mg-primary-soft)' : 'var(--mg-card)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 18, height: 18, borderRadius: 100, border: `2px solid ${opt.sel ? 'var(--mg-primary)' : 'var(--mg-border-2)'}`, display: 'grid', placeItems: 'center' }}>
                          {opt.sel && <div style={{ width: 8, height: 8, borderRadius: 100, background: 'var(--mg-primary)' }} />}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 500 }}>{opt.label}</div>
                          <div style={{ fontSize: 11, color: 'var(--mg-text-3)', marginTop: 2 }}>{opt.sub}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Field label="Meta de ganho semanal" prefix="R$" value="2000" onChange={() => {}} />
              <Field label="Plataformas que você usa" value="iFood, Rappi, 99" onChange={() => {}} />
            </Stagger>
          )}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 20px 36px', background: 'linear-gradient(to top, var(--mg-bg) 60%, transparent)' }}>
        <button className="mg-btn" onClick={next}>
          {step < 2 ? 'Continuar' : 'Finalizar cadastro'} <IcArrowR size={16} />
        </button>
      </div>
    </div>
  );
}

function EsqueciSenha({ onBack, onDone }) {
  const [step, setStep] = React.useState(0);
  return (
    <div className="mg-screen">
      <div style={{ height: 54 }} />
      <div className="mg-header">
        <div className="mg-back" onClick={() => step === 0 ? onBack() : setStep(step - 1)}><IcArrowL size={18} /></div>
        <div className="mg-label">Recuperar senha</div>
        <div style={{ width: 38 }} />
      </div>

      <div key={step} className="mg-fade-in" style={{ padding: '24px 24px 0' }}>
        {step === 0 && (
          <>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--mg-primary-soft)', color: 'var(--mg-primary)', display: 'grid', placeItems: 'center', marginBottom: 18 }}>
              <IcLock size={28} stroke={1.6} />
            </div>
            <h1 className="mg-h1" style={{ fontSize: 28, margin: '0 0 8px' }}>Esqueceu a senha?</h1>
            <div className="mg-body" style={{ marginBottom: 22 }}>Digite seu e-mail e enviaremos um código de 4 dígitos.</div>
            <Field label="E-mail" value="lucas@email.com" onChange={() => {}} />
            <button className="mg-btn" style={{ marginTop: 16 }} onClick={() => setStep(1)}>Enviar código <IcArrowR size={14} /></button>
          </>
        )}
        {step === 1 && (
          <>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--mg-primary-soft)', color: 'var(--mg-primary)', display: 'grid', placeItems: 'center', marginBottom: 18 }}>
              <IcBell size={28} stroke={1.6} />
            </div>
            <h1 className="mg-h1" style={{ fontSize: 28, margin: '0 0 8px' }}>Verifique seu e-mail</h1>
            <div className="mg-body" style={{ marginBottom: 22 }}>Enviamos um código para <b style={{ color: 'var(--mg-text)' }}>lucas@email.com</b></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 20 }}>
              {['4','7','2','9'].map((d, i) => (
                <div key={i} className="mg-card" style={{ width: 56, height: 64, display: 'grid', placeItems: 'center', borderColor: 'var(--mg-primary)' }}>
                  <span className="mg-num" style={{ fontSize: 28 }}>{d}</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--mg-text-3)', marginBottom: 18 }}>
              Não recebeu? <button style={{ background: 'none', border: 'none', color: 'var(--mg-primary)', fontWeight: 500, cursor: 'pointer' }}>Reenviar em 0:42</button>
            </div>
            <button className="mg-btn" onClick={() => setStep(2)}>Verificar <IcArrowR size={14} /></button>
          </>
        )}
        {step === 2 && (
          <>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--mg-primary-soft)', color: 'var(--mg-primary)', display: 'grid', placeItems: 'center', marginBottom: 18 }}>
              <IcShield size={28} stroke={1.6} />
            </div>
            <h1 className="mg-h1" style={{ fontSize: 28, margin: '0 0 8px' }}>Nova senha</h1>
            <div className="mg-body" style={{ marginBottom: 22 }}>Use ao menos 8 caracteres com letras e números.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Field label="Nova senha" value="••••••••" onChange={() => {}} />
              <Field label="Confirmar senha" value="••••••••" onChange={() => {}} />
            </div>
            <button className="mg-btn" style={{ marginTop: 16 }} onClick={onDone}><IcCheck size={14} /> Salvar nova senha</button>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { Splash, Login, Cadastro, EsqueciSenha });
