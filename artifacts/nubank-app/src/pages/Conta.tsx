import { useState } from 'react';
import BottomNav from '../components/BottomNav';
import { useApp, formatCurrency } from '../contexts/AppContext';

type Screen = 'home' | 'conta' | 'cartao' | 'pix' | 'admin';

interface ContaProps {
  navigate: (screen: Screen) => void;
}

function parseBRL(s: string): number {
  const clean = s.replace(/\./g, '').replace(',', '.');
  const n = parseFloat(clean);
  return isNaN(n) ? 0 : Math.round(n * 100);
}

export default function Conta({ navigate }: ContaProps) {
  const { config, setConfig, transactions } = useApp();
  const [editingBalance, setEditingBalance] = useState(false);
  const [balanceInput, setBalanceInput] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const grouped: { date: string; items: typeof transactions }[] = [];
  const dateMap = new Map<string, typeof transactions>();
  transactions.forEach(t => {
    const arr = dateMap.get(t.date) ?? [];
    arr.push(t);
    dateMap.set(t.date, arr);
  });
  dateMap.forEach((items, date) => grouped.push({ date, items }));

  const openEdit = () => {
    setBalanceInput((config.balance / 100).toFixed(2).replace('.', ','));
    setEditingBalance(true);
  };

  const saveBalance = () => {
    setConfig({ ...config, balance: parseBRL(balanceInput) });
    setEditingBalance(false);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b', paddingBottom: 128 }}>
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center"
        style={{ backgroundColor: '#6200a0', color: '#ffffff', paddingLeft: 20, paddingRight: 20, paddingTop: 16, paddingBottom: 16 }}>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('home')} className="hover:opacity-80 active:scale-95 transition-all">
            <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>arrow_back</span>
          </button>
          <span style={{ fontSize: 22, lineHeight: '28px', fontWeight: 700, color: '#ffffff' }}>Conta</span>
        </div>
        <button className="hover:opacity-80">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>help</span>
        </button>
      </nav>

      <main className="no-scrollbar overflow-y-auto" style={{ marginTop: 80, paddingLeft: 20, paddingRight: 20 }}>
        {/* Balance */}
        <section style={{ paddingTop: 16, paddingBottom: 16 }}>
          <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#4d4354' }}>Saldo disponível</span>
          </div>
          {editingBalance ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span style={{ fontSize: 20, fontWeight: 600, color: '#4d4354' }}>R$</span>
                <input
                  value={balanceInput}
                  onChange={e => setBalanceInput(e.target.value)}
                  autoFocus
                  className="rounded-xl flex-1"
                  style={{
                    backgroundColor: '#f0edec', border: '2px solid #820ad1',
                    padding: '10px 14px', fontSize: 24, fontWeight: 700, color: '#1c1b1b', outline: 'none',
                  }}
                  placeholder="0,00"
                />
              </div>
              <div className="flex gap-2">
                <button onClick={saveBalance}
                  className="flex-1 rounded-full flex items-center justify-center gap-1 active:scale-95"
                  style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 44, fontSize: 14, fontWeight: 600 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>check</span>
                  Salvar
                </button>
                <button onClick={() => setEditingBalance(false)}
                  className="flex-1 rounded-full flex items-center justify-center gap-1 active:scale-95"
                  style={{ backgroundColor: '#f0edec', color: '#4d4354', height: 44, fontSize: 14, fontWeight: 600 }}>
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <h1 style={{ fontSize: 28, lineHeight: '34px', fontWeight: 700, color: '#1c1b1b', margin: 0 }}>
                {formatCurrency(config.balance)}
              </h1>
              <button onClick={openEdit} className="rounded-full p-2 hover:bg-surface-container active:scale-95 transition-all"
                style={{ backgroundColor: 'rgba(130,10,209,0.08)' }}>
                <span className="material-symbols-outlined" style={{ color: '#820ad1', fontSize: 18 }}>edit</span>
              </button>
              {savedFlash && (
                <span style={{ fontSize: 12, color: '#036e00', fontWeight: 600 }}>✓ Salvo!</span>
              )}
            </div>
          )}
        </section>

        {/* Bento Cards */}
        <section className="grid grid-cols-2 gap-4" style={{ marginBottom: 16 }}>
          <div className="rounded-xl flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
            style={{ backgroundColor: '#ffffff', padding: 16, boxShadow: '0px 4px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(208,194,215,0.3)', aspectRatio: '1' }}>
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined" style={{ color: '#6200a0', fontVariationSettings: '"FILL" 1' }}>savings</span>
              <span className="material-symbols-outlined" style={{ color: '#7f7386', fontSize: 18 }}>chevron_right</span>
            </div>
            <div>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', margin: '0 0 4px' }}>Dinheiro guardado</p>
              <p style={{ fontSize: 16, lineHeight: '24px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>R$ 5.000,00</p>
            </div>
          </div>
          <div className="rounded-xl flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
            style={{ backgroundColor: '#ffffff', padding: 16, boxShadow: '0px 4px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(208,194,215,0.3)', aspectRatio: '1' }}>
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined" style={{ color: '#036e00', fontVariationSettings: '"FILL" 1' }}>trending_up</span>
              <span className="material-symbols-outlined" style={{ color: '#7f7386', fontSize: 18 }}>chevron_right</span>
            </div>
            <div>
              <p style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#4d4354', margin: '0 0 4px' }}>Rendimento total</p>
              <p style={{ fontSize: 16, lineHeight: '24px', fontWeight: 600, color: '#036e00', margin: 0 }}>+R$ 142,50</p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="flex overflow-x-auto no-scrollbar gap-4" style={{ paddingTop: 4, paddingBottom: 4, marginBottom: 24 }}>
          {[
            { icon: 'account_balance_wallet', label: 'Depositar' },
            { icon: 'payments', label: 'Pagar' },
            { icon: 'move_up', label: 'Transferir' },
            { icon: 'request_quote', label: 'Emprestar' },
            { icon: 'add_card', label: 'Cobrar' },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-2" style={{ minWidth: 80 }}>
              <button className="rounded-full flex items-center justify-center hover:bg-surface-variant active:scale-95 transition-all"
                style={{ width: 56, height: 56, backgroundColor: '#ebe7e7' }}>
                <span className="material-symbols-outlined" style={{ color: '#1c1b1b' }}>{item.icon}</span>
              </button>
              <span style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#1c1b1b', textAlign: 'center' }}>{item.label}</span>
            </div>
          ))}
        </section>

        <hr style={{ borderTop: '1px solid rgba(208,194,215,0.3)', marginBottom: 24 }} />

        {/* History */}
        <section style={{ paddingBottom: 40 }}>
          <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: '0 0 16px' }}>Histórico</h2>
          <div className="relative" style={{ marginBottom: 16 }}>
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#7f7386' }}>search</span>
            <input className="w-full rounded-full"
              style={{ backgroundColor: '#f6f3f2', border: 'none', padding: '12px 16px 12px 48px', fontSize: 14, color: '#1c1b1b', outline: 'none' }}
              placeholder="Buscar no histórico" />
          </div>
          {grouped.map(({ date, items }) => (
            <div key={date} style={{ paddingTop: 8, paddingBottom: 8 }}>
              <p style={{ fontSize: 12, fontWeight: 500, color: '#4d4354', marginBottom: 8 }}>{date}</p>
              {items.map(t => (
                <div key={t.id} className="flex items-center gap-4 active:bg-surface-container transition-colors"
                  style={{ paddingTop: 16, paddingBottom: 16 }}>
                  <div className="rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ width: 48, height: 48, backgroundColor: t.type === 'received' ? 'rgba(130,10,209,0.1)' : '#ebe7e7' }}>
                    <span className="material-symbols-outlined"
                      style={{ color: t.type === 'received' ? '#6200a0' : '#7f7386', fontVariationSettings: t.type === 'received' ? '"FILL" 1' : '"FILL" 0' }}>
                      {t.type === 'received' ? 'call_received' : t.type === 'sent' ? 'call_made' : t.type === 'debit' ? 'shopping_bag' : 'bolt'}
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 16, fontWeight: 600, color: '#1c1b1b', margin: '0 0 2px' }}>{t.description}</p>
                    <p style={{ fontSize: 14, color: '#4d4354', margin: 0 }}>{t.detail}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 16, fontWeight: 600, color: t.type === 'received' ? '#6200a0' : '#1c1b1b', margin: 0 }}>
                      {formatCurrency(Math.abs(t.amount))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </section>
      </main>

      <BottomNav active="planejamento" onNavigate={(tab) => { if (tab === 'home') navigate('home'); }} />
    </div>
  );
}
