import BottomNav from '../components/BottomNav';
import { useApp, formatCurrency } from '../contexts/AppContext';

type Screen = 'home' | 'conta' | 'cartao' | 'pix' | 'admin';

interface CartaoCreditoProps {
  navigate: (screen: Screen) => void;
}

export default function CartaoCredito({ navigate }: CartaoCreditoProps) {
  const { config } = useApp();
  const available = config.creditLimit - config.creditCardBalance;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b' }}>
      {/* TopAppBar */}
      <header
        className="fixed top-0 w-full z-50 flex justify-between items-center"
        style={{ backgroundColor: '#fcf9f8', paddingLeft: 20, paddingRight: 20, paddingTop: 16, paddingBottom: 16, borderBottom: '1px solid rgba(208,194,215,0.3)' }}
      >
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('home')} className="hover:opacity-80 active:scale-95 transition-all">
            <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>arrow_back</span>
          </button>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#820ad1', fontFamily: 'Hanken Grotesk, sans-serif' }}>Nu</span>
        </div>
        <button className="hover:opacity-80 active:scale-95">
          <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>help</span>
        </button>
      </header>

      <main style={{ marginTop: 64, marginBottom: 96, flex: 1, overflowY: 'auto' }}>
        {/* Main Credit Card Header */}
        <section style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 24, paddingBottom: 24, borderBottom: '1px solid #d0c2d7' }}>
          <h1 style={{ fontSize: 22, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: '0 0 16px' }}>Cartão de Crédito</h1>
          <div>
            <p style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354', marginBottom: 4 }}>Fatura atual</p>
            <p style={{ fontSize: 28, lineHeight: '34px', fontWeight: 700, color: '#00A9E0', margin: 0 }}>{formatCurrency(config.creditCardBalance)}</p>
          </div>
          <div className="flex items-center gap-2" style={{ marginTop: 16 }}>
            <p style={{ fontSize: 14, lineHeight: '20px', color: '#4d4354', margin: 0 }}>Limite disponível:</p>
            <p style={{ fontSize: 14, lineHeight: '16px', fontWeight: 700, color: '#036e00', margin: 0 }}>{formatCurrency(available)}</p>
          </div>
        </section>

        {/* Quick Actions */}
        <section style={{ paddingTop: 24, paddingBottom: 24, borderBottom: '1px solid #d0c2d7', overflow: 'hidden' }}>
          <div className="flex overflow-x-auto hide-scrollbar gap-3" style={{ paddingLeft: 20, paddingRight: 20 }}>
            {[
              { icon: 'payments', label: 'Pagar fatura' },
              { icon: 'description', label: 'Resumo de faturas' },
              { icon: 'tune', label: 'Ajustar limite' },
              { icon: 'credit_card', label: 'Cartão virtual' },
              { icon: 'lock', label: 'Bloquear cartão' },
            ].map(item => (
              <button key={item.label} className="flex flex-col items-center gap-2 flex-shrink-0 group active:scale-95 transition-transform">
                <div
                  className="rounded-full flex items-center justify-center group-hover:bg-surface-container-high transition-colors"
                  style={{ width: 56, height: 56, backgroundColor: '#f0edec' }}
                >
                  <span className="material-symbols-outlined" style={{ color: '#1c1b1b' }}>{item.icon}</span>
                </div>
                <span style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, textAlign: 'center', width: 64, color: '#1c1b1b' }}>{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Next Bills */}
        <section style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 24, paddingBottom: 24, borderBottom: '1px solid #d0c2d7' }}>
          <h2 style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354', marginBottom: 16 }}>Próximas faturas</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl" style={{ backgroundColor: '#f6f3f2', padding: 16, borderLeft: '4px solid #00A9E0' }}>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', textTransform: 'uppercase', margin: 0 }}>AGOSTO</p>
              <p style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', marginTop: 4, marginBottom: 0 }}>R$ 450,20</p>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', marginTop: 8, marginBottom: 0 }}>Aberta</p>
            </div>
            <div className="rounded-xl" style={{ backgroundColor: '#f6f3f2', padding: 16, borderLeft: '4px solid #d0c2d7' }}>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', textTransform: 'uppercase', margin: 0 }}>SETEMBRO</p>
              <p style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#4d4354', marginTop: 4, marginBottom: 0 }}>R$ 120,00</p>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', marginTop: 8, marginBottom: 0 }}>Futura</p>
            </div>
          </div>
        </section>

        {/* Transactions */}
        <section style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 24, paddingBottom: 24 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Histórico</h2>
            <button style={{ color: '#6200a0', fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em' }}>Ver tudo</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              { icon: 'shopping_bag', name: 'Supermercado Silva', amount: 'R$ 156,90', when: 'Ontem • Cartão Físico' },
              { icon: 'restaurant', name: 'Restaurante Sabor', amount: 'R$ 84,20', when: '12 Ago • Cartão Virtual' },
              { icon: 'local_gas_station', name: 'Posto Ipiranga', amount: 'R$ 250,00', when: '11 Ago • Cartão Físico' },
              { icon: 'subscriptions', name: 'Netflix.com', amount: 'R$ 55,90', when: '10 Ago • Cartão Virtual' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: 40, height: 40, backgroundColor: '#f0edec' }}>
                  <span className="material-symbols-outlined" style={{ color: '#4d4354', fontSize: 20 }}>{item.icon}</span>
                </div>
                <div style={{ flex: 1, borderBottom: i < 3 ? '1px solid #d0c2d7' : 'none', paddingBottom: 16 }}>
                  <div className="flex justify-between items-start">
                    <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>{item.name}</span>
                    <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>{item.amount}</span>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: '20px', color: '#4d4354', marginTop: 4, marginBottom: 0 }}>{item.when}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav active="home" onNavigate={(tab) => {
        if (tab === 'home') navigate('home');
        if (tab === 'planejamento') navigate('conta');
      }} />
    </div>
  );
}
