// MotoGest — App shell, tab bar, navigation, tweaks

const TABS = [
  { id: 'home', label: 'Início', icon: IcHome },
  { id: 'ganhos', label: 'Ganhos', icon: IcChart },
  { id: 'corrida', label: '', icon: IcPlay, primary: true },
  { id: 'manutencao', label: 'Moto', icon: IcWrench },
  { id: 'perfil', label: 'Perfil', icon: IcUser },
];

function TabBar({ active, onChange }) {
  return (
    <div className="mg-tabbar">
      {TABS.map(t => {
        const Ic = t.icon;
        const isActive = t.id === active;
        if (t.primary) {
          return (
            <div key={t.id} className="mg-tab" onClick={() => onChange(t.id)} style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', top: -22, width: 56, height: 56, borderRadius: '50%',
                background: 'var(--mg-primary)', color: '#0F0F0F',
                display: 'grid', placeItems: 'center',
                boxShadow: '0 8px 24px var(--mg-primary-glow)',
                transition: 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              }} onMouseDown={e => e.currentTarget.style.transform = 'scale(0.92)'}
                 onMouseUp={e => e.currentTarget.style.transform = ''}
                 onMouseLeave={e => e.currentTarget.style.transform = ''}>
                <IcPlay size={22} />
              </div>
            </div>
          );
        }
        return (
          <div key={t.id} className={'mg-tab' + (isActive ? ' active' : '')} onClick={() => onChange(t.id)}>
            <span className="icon-wrap"><Ic size={22} stroke={isActive ? 2.2 : 1.8} /></span>
            <span>{t.label}</span>
          </div>
        );
      })}
    </div>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primaryColor": "#FF5E1A",
  "startScreen": "splash",
  "language": "pt",
  "showHomeAlert": true,
  "fontScale": 1.0
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // apply primary color tweak
  React.useEffect(() => {
    document.documentElement.style.setProperty('--mg-primary', t.primaryColor);
    const r = parseInt(t.primaryColor.slice(1, 3), 16);
    const g = parseInt(t.primaryColor.slice(3, 5), 16);
    const b = parseInt(t.primaryColor.slice(5, 7), 16);
    document.documentElement.style.setProperty('--mg-primary-soft', `rgba(${r}, ${g}, ${b}, 0.12)`);
    document.documentElement.style.setProperty('--mg-primary-glow', `rgba(${r}, ${g}, ${b}, 0.35)`);
  }, [t.primaryColor]);

  // initial screen — query param wins (for flow canvas), else tweak default
  const urlScreen = (() => {
    try { return new URLSearchParams(location.search).get('screen'); } catch (e) { return null; }
  })();
  const [screen, setScreen] = React.useState(urlScreen || t.startScreen);
  const [tab, setTab] = React.useState('home');

  // sync if tweak changes (but not when iframed via ?screen=)
  React.useEffect(() => { if (!urlScreen) setScreen(t.startScreen); }, [t.startScreen]);

  // route map
  const tabToScreen = { home: 'dashboard', ganhos: 'ganhos', manutencao: 'manutencao', perfil: 'perfil' };
  const screenToTab = { dashboard: 'home', ganhos: 'ganhos', manutencao: 'manutencao', perfil: 'home', abastecimento: 'home', metas: 'home', relatorio: 'home' };

  const goTab = (tabId) => {
    setTab(tabId);
    if (tabId === 'corrida') { setScreen('corrida'); return; }
    setScreen(tabToScreen[tabId] || 'dashboard');
  };

  const navTo = (s) => { setScreen(s); setTab(screenToTab[s] || 'home'); };

  const showTabBar = ['dashboard', 'ganhos', 'manutencao', 'perfil'].includes(screen);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', fontSize: `${t.fontScale * 100}%` }}>
      <div key={screen} className="mg-fade-in" style={{ position: 'absolute', inset: 0 }}>
        {screen === 'splash' && <Splash onDone={() => navTo('login')} />}
        {screen === 'login' && <Login onLogin={() => navTo('dashboard')} onSignup={() => navTo('cadastro')} onForgot={() => navTo('esqueci')} />}
        {screen === 'cadastro' && <Cadastro onDone={() => navTo('onboarding')} onBack={() => navTo('login')} />}
        {screen === 'esqueci' && <EsqueciSenha onBack={() => navTo('login')} onDone={() => navTo('login')} />}
        {screen === 'onboarding' && <Onboarding onDone={() => navTo('dashboard')} />}
        {screen === 'dashboard' && <Dashboard onNav={navTo} onStartRace={() => navTo('corrida')} />}
        {screen === 'corrida' && <Corrida onBack={() => navTo('dashboard')} />}
        {screen === 'abastecimento' && <Abastecimento onBack={() => navTo('dashboard')} onSave={() => navTo('dashboard')} />}
        {screen === 'manutencao' && <Manutencao onBack={() => navTo('dashboard')} />}
        {screen === 'ganhos' && <Ganhos onBack={() => navTo('dashboard')} />}
        {screen === 'relatorio' && <Relatorio onBack={() => navTo('dashboard')} />}
        {screen === 'metas' && <Metas onBack={() => navTo('dashboard')} />}
        {screen === 'perfil' && <PerfilMoto onBack={() => navTo('dashboard')} />}
        {screen === 'mapa' && <Mapa onBack={() => navTo('dashboard')} />}
      </div>

      {showTabBar && <TabBar active={tab} onChange={goTab} />}

      <TweaksPanel title="Tweaks">
        <TweakSection title="Tela inicial">
          <TweakSelect value={t.startScreen} onChange={v => setTweak('startScreen', v)}
            options={[
              { value: 'splash', label: 'Splash' },
              { value: 'login', label: 'Login' },
              { value: 'cadastro', label: 'Cadastro' },
              { value: 'esqueci', label: 'Recuperar senha' },
              { value: 'onboarding', label: 'Onboarding' },
              { value: 'dashboard', label: 'Dashboard' },
              { value: 'corrida', label: 'Corrida ativa' },
              { value: 'abastecimento', label: 'Abastecimento' },
              { value: 'manutencao', label: 'Manutenção' },
              { value: 'ganhos', label: 'Ganhos' },
              { value: 'relatorio', label: 'Relatório mensal' },
              { value: 'metas', label: 'Metas' },
              { value: 'perfil', label: 'Perfil da moto' },
              { value: 'mapa', label: 'Mapa (postos/oficinas)' },
            ]} />
        </TweakSection>

        <TweakSection title="Identidade visual">
          <TweakColor label="Cor primária" value={t.primaryColor} onChange={v => setTweak('primaryColor', v)} />
          <TweakRadio label="Preset" value={t.primaryColor} onChange={v => setTweak('primaryColor', v)}
            options={[
              { value: '#FF5E1A', label: 'Laranja' },
              { value: '#2ECC71', label: 'Verde' },
              { value: '#FFD500', label: 'Amarelo' },
              { value: '#9B5CFF', label: 'Roxo' },
            ]} />
        </TweakSection>

        <TweakSection title="Conteúdo">
          <TweakToggle label="Alerta de manutenção no início" value={t.showHomeAlert} onChange={v => setTweak('showHomeAlert', v)} />
          <TweakSlider label="Escala da fonte" min={0.85} max={1.15} step={0.05} value={t.fontScale} onChange={v => setTweak('fontScale', v)} formatValue={v => v.toFixed(2) + '×'} />
        </TweakSection>

        <TweakSection title="Atalhos de fluxo">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <TweakButton onClick={() => navTo('dashboard')}>Home</TweakButton>
            <TweakButton onClick={() => navTo('corrida')}>Corrida</TweakButton>
            <TweakButton onClick={() => navTo('abastecimento')}>Abastecer</TweakButton>
            <TweakButton onClick={() => navTo('manutencao')}>Manutenção</TweakButton>
            <TweakButton onClick={() => navTo('ganhos')}>Ganhos</TweakButton>
            <TweakButton onClick={() => navTo('relatorio')}>Relatório</TweakButton>
            <TweakButton onClick={() => navTo('metas')}>Metas</TweakButton>
            <TweakButton onClick={() => navTo('perfil')}>Perfil</TweakButton>
            <TweakButton onClick={() => navTo('mapa')}>Mapa</TweakButton>
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

// Mount inside the iOS frame
const root = ReactDOM.createRoot(document.getElementById('app-root'));
root.render(
  <IOSDevice dark={true}>
    <App />
  </IOSDevice>
);
