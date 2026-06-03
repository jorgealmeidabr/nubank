import { useState } from 'react';
import BottomNav from '../components/BottomNav';
import { useApp, formatCurrency } from '../contexts/AppContext';

type Screen = 'home' | 'conta' | 'cartao' | 'pix' | 'admin';

interface HomeProps {
  navigate: (screen: Screen) => void;
}

export default function Home({ navigate }: HomeProps) {
  const { config, currentUser } = useApp();
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrolled((e.target as HTMLDivElement).scrollTop > 20);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b' }}>
      {/* Top App Bar */}
      <header
        className="fixed top-0 w-full z-50 transition-all duration-300"
        style={{
          backgroundColor: '#6200a0',
          paddingTop: 48,
          paddingBottom: scrolled ? 16 : 24,
          paddingLeft: 20,
          paddingRight: 20,
          boxShadow: scrolled ? '0 4px 6px -1px rgba(0,0,0,0.15)' : 'none',
        }}
      >
        <div className="flex justify-between items-center" style={{ marginBottom: 24 }}>
          <div className="flex items-center gap-4">
            <div
              className="rounded-full flex items-center justify-center overflow-hidden border-2"
              style={{ width: 48, height: 48, backgroundColor: '#820ad1', borderColor: '#820ad1' }}
            >
              <span className="material-symbols-outlined" style={{ color: '#e4c0ff', fontSize: 28 }}>person</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setIsVisible(v => !v)} style={{ color: '#ffffff' }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"wght" 200' }}>
                {isVisible ? 'visibility' : 'visibility_off'}
              </span>
            </button>
            <button style={{ color: '#ffffff' }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"wght" 200' }}>help</span>
            </button>
            <button style={{ color: '#ffffff' }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: '"wght" 200' }}>mail</span>
            </button>
          </div>
        </div>
        <h1 style={{ fontSize: 22, lineHeight: '28px', fontWeight: 600, color: '#ffffff', margin: 0 }}>
          Olá, {currentUser?.displayName ?? config.accountName}
        </h1>
      </header>

      {/* Main Content */}
      <main
        className="flex-grow no-scrollbar overflow-y-auto"
        style={{ paddingTop: 190, paddingBottom: 96 }}
        onScroll={handleScroll}
      >
        {/* Account Balance Section */}
        <section
          className="cursor-pointer hover:bg-surface-container-low transition-colors group"
          onClick={() => navigate('conta')}
          style={{ padding: '24px 20px' }}
        >
          <div className="flex justify-between items-center" style={{ marginBottom: 8 }}>
            <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Conta</h2>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386' }}>chevron_right</span>
          </div>
          <div style={{ fontSize: 22, lineHeight: '28px', fontWeight: 700, color: '#1c1b1b' }}>
            {isVisible ? formatCurrency(config.balance) : '••••'}
          </div>
        </section>

        {/* Action Bar */}
        <section style={{ paddingTop: 16, paddingBottom: 16, marginBottom: 16 }}>
          <div className="flex gap-4 overflow-x-auto no-scrollbar" style={{ paddingLeft: 20, paddingRight: 20 }}>
            {[
              { icon: 'payments', label: 'Pix', action: () => navigate('pix') },
              { icon: 'barcode_scanner', label: 'Pagar', action: () => {} },
              { icon: 'handshake', label: 'Pegar Emprestado', action: () => {} },
              { icon: 'move_up', label: 'Transferir', action: () => navigate('pix') },
              { icon: 'move_to_inbox', label: 'Depositar', action: () => {} },
              { icon: 'stay_current_portrait', label: 'Recarga', action: () => {} },
              { icon: 'favorite', label: 'Doação', action: () => {} },
            ].map(item => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer"
                onClick={item.action}
              >
                <div
                  className="flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors"
                  style={{ width: 64, height: 64, backgroundColor: '#f0edec' }}
                >
                  <span className="material-symbols-outlined" style={{ color: '#1c1b1b' }}>{item.icon}</span>
                </div>
                <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b', textAlign: 'center', whiteSpace: 'nowrap' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* My Cards */}
        <section style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <div
            className="rounded-xl flex items-center gap-4 cursor-pointer hover:bg-surface-container-high transition-colors"
            style={{ backgroundColor: '#f0edec', padding: 20 }}
          >
            <span className="material-symbols-outlined" style={{ color: '#1c1b1b' }}>credit_card</span>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Meus cartões</span>
          </div>
        </section>

        {/* Info Cards */}
        <section style={{ marginBottom: 24 }}>
          <div className="flex gap-4 overflow-x-auto no-scrollbar" style={{ paddingLeft: 20, paddingRight: 20 }}>
            {[
              <>Novidade: conheça o <span style={{ color: '#6200a0', fontWeight: 700 }}>novo shopping</span> com ofertas exclusivas para você.</>,
              <>Você tem até <span style={{ color: '#6200a0', fontWeight: 700 }}>R$ 25.000,00</span> disponíveis para empréstimo.</>,
              <>Organize sua vida financeira com as <span style={{ color: '#6200a0', fontWeight: 700 }}>Caixinhas</span> do Nu.</>,
            ].map((text, i) => (
              <div
                key={i}
                className="rounded-xl flex flex-col justify-between cursor-pointer hover:bg-surface-container-high transition-colors"
                style={{ minWidth: 280, backgroundColor: '#f0edec', padding: 20 }}
              >
                <p style={{ fontSize: 14, lineHeight: '20px', color: '#1c1b1b', margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <hr style={{ borderTop: '1px solid #d0c2d7', margin: '0 20px 24px' }} />

        {/* Credit Card Section */}
        <section
          className="cursor-pointer hover:bg-surface-container-low transition-colors group py-2"
          onClick={() => navigate('cartao')}
          style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}
        >
          <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>credit_card</span>
              <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Cartão de Crédito</h2>
            </div>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386' }}>chevron_right</span>
          </div>
          <div className="flex flex-col gap-1">
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354' }}>Fatura atual</span>
            <span style={{ fontSize: 22, lineHeight: '28px', fontWeight: 700, color: '#1c1b1b' }}>
              {isVisible ? formatCurrency(config.creditCardBalance) : '••••'}
            </span>
            <span style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', marginTop: 4 }}>
              Limite disponível de {formatCurrency(config.creditLimit - config.creditCardBalance)}
            </span>
          </div>
        </section>

        <hr style={{ borderTop: '1px solid #d0c2d7', margin: '0 20px 24px' }} />

        {/* Loan Section */}
        <section className="cursor-pointer hover:bg-surface-container-low transition-colors group py-2" style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>handshake</span>
              <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Empréstimo</h2>
            </div>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386' }}>chevron_right</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354', margin: 0 }}>Valor disponível de até R$ 25.000,00</p>
        </section>

        <hr style={{ borderTop: '1px solid #d0c2d7', margin: '0 20px 24px' }} />

        {/* Next Payment */}
        <section className="cursor-pointer hover:bg-surface-container-low transition-colors group py-2" style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>calendar_today</span>
              <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Próximo pagamento</h2>
            </div>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386' }}>chevron_right</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354', margin: 0 }}>Segunda-feira, 25 de Outubro</p>
        </section>

        <hr style={{ borderTop: '1px solid #d0c2d7', margin: '0 20px 24px' }} />

        {/* Explore */}
        <section style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', marginBottom: 16 }}>Acompanhe também</h2>
          <div
            className="rounded-xl flex items-center justify-between cursor-pointer hover:bg-surface-container-high transition-colors"
            style={{ backgroundColor: '#f0edec', padding: 20 }}
          >
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined" style={{ color: '#1c1b1b' }}>auto_awesome</span>
              <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Assistente de pagamentos</span>
            </div>
            <span style={{ backgroundColor: '#6200a0', color: '#ffffff', padding: '4px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700 }}>NOVO</span>
          </div>
        </section>
      </main>

      <BottomNav active="home" onNavigate={(tab) => {
        if (tab === 'planejamento') navigate('conta');
      }} />
    </div>
  );
}
