import { useState } from 'react';
import { useApp, formatCurrency } from '../contexts/AppContext';
import { Screen, PixTransferData } from '../App';

interface RevisarPixProps {
  navigate: (screen: Screen) => void;
  pixData: PixTransferData;
}

export default function RevisarPix({ navigate, pixData }: RevisarPixProps) {
  const { config, setConfig, addTransaction } = useApp();
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const { amount, recipientName, recipientKey, recipientBank } = pixData;

  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const handleTransfer = () => {
    if (done || processing) return;
    setProcessing(true);
    setTimeout(() => {
      const newBalance = config.balance - amount;
      setConfig({ ...config, balance: Math.max(0, newBalance) });
      addTransaction({
        id: `sent_${Date.now()}`,
        type: 'sent',
        description: 'Transferência enviada',
        detail: `Pix - ${recipientName}`,
        amount: -amount,
        date: 'Agora',
      });
      setProcessing(false);
      setDone(true);
      setTimeout(() => navigate('comprovante'), 600);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b' }}>
      <header className="w-full flex items-center px-5 py-4" style={{ backgroundColor: '#6200a0' }}>
        <button
          onClick={() => navigate('transferir')}
          className="flex items-center justify-center w-10 h-10 hover:bg-white/10 rounded-full transition-colors active:scale-95"
        >
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>close</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-5 pt-4 pb-32 max-w-lg mx-auto w-full">
        <h1 style={{ fontSize: 26, lineHeight: '32px', fontWeight: 700, color: '#1c1b1b', margin: 0 }}>
          Revisando sua transferência
        </h1>

        {/* Value */}
        <section className="flex flex-col gap-1">
          <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.05em', color: '#4d4354', margin: 0, textTransform: 'uppercase' }}>Valor</p>
          <div className="flex items-baseline gap-2">
            <span style={{ fontSize: 32, fontWeight: 700, color: '#1c1b1b' }}>{formatCurrency(amount)}</span>
            <button onClick={() => navigate('transferir')} className="p-1 rounded-full transition-colors">
              <span className="material-symbols-outlined" style={{ color: '#6200a0', fontSize: 20 }}>edit</span>
            </button>
          </div>
        </section>

        {/* Para */}
        <div className="rounded-2xl flex flex-col gap-0 overflow-hidden shadow-sm"
          style={{ backgroundColor: '#ffffff', border: '1px solid #e8e0ef' }}>
          <div className="px-5 py-4" style={{ borderBottom: '1px solid #f0edec' }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#7f7386', margin: '0 0 6px', textTransform: 'uppercase' }}>Para</p>
            <div className="flex items-center justify-between">
              <div>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>{recipientName}</p>
                {pixData.recipientCPF && (
                  <p style={{ fontSize: 13, color: '#4d4354', margin: '2px 0 0' }}>CPF: {pixData.recipientCPF}</p>
                )}
              </div>
              <button onClick={() => navigate('chave')} className="px-3 py-1 rounded-full"
                style={{ color: '#6200a0', fontSize: 13, fontWeight: 600 }}>Trocar</button>
            </div>
          </div>
          <div className="px-5 py-3 flex justify-between" style={{ borderBottom: '1px solid #f0edec' }}>
            <span style={{ fontSize: 14, color: '#4d4354' }}>Instituição</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1c1b1b' }}>{recipientBank}</span>
          </div>
          {recipientKey && (
            <div className="px-5 py-3 flex justify-between" style={{ borderBottom: '1px solid #f0edec' }}>
              <span style={{ fontSize: 14, color: '#4d4354' }}>Chave Pix</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1c1b1b', maxWidth: 180, textAlign: 'right', wordBreak: 'break-all' }}>{recipientKey}</span>
            </div>
          )}
          <div className="px-5 py-3 flex justify-between" style={{ borderBottom: '1px solid #f0edec' }}>
            <span style={{ fontSize: 14, color: '#4d4354' }}>Tipo de conta</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1c1b1b' }}>Conta corrente</span>
          </div>
          <div className="px-5 py-3 flex justify-between">
            <span style={{ fontSize: 14, color: '#4d4354' }}>Via</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1c1b1b' }}>Pix</span>
          </div>
        </div>

        {/* Quando */}
        <div className="rounded-2xl overflow-hidden shadow-sm"
          style={{ backgroundColor: '#ffffff', border: '1px solid #e8e0ef' }}>
          <div className="px-5 py-4 flex justify-between items-center" style={{ borderBottom: '1px solid #f0edec' }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#7f7386', margin: '0 0 4px', textTransform: 'uppercase' }}>Quando</p>
              <p style={{ fontSize: 15, color: '#1c1b1b', margin: 0 }}>{dateStr} às {timeStr}</p>
            </div>
          </div>
          <div className="px-5 py-4 flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ color: '#4d4354', fontSize: 20 }}>account_balance_wallet</span>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#7f7386', margin: '0 0 2px', textTransform: 'uppercase' }}>Forma de pagamento</p>
              <p style={{ fontSize: 15, color: '#1c1b1b', margin: 0 }}>Saldo da conta</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 px-1">
          <span className="material-symbols-outlined" style={{ color: '#4d4354', fontSize: 18, flexShrink: 0, marginTop: 2 }}>verified_user</span>
          <p style={{ fontSize: 13, lineHeight: '20px', color: '#4d4354', margin: 0 }}>
            Sua transferência é protegida e processada instantaneamente pelo Banco Central do Brasil via Pix.
          </p>
        </div>
      </main>

      <footer
        className="fixed bottom-0 left-0 right-0 flex flex-col gap-3"
        style={{ padding: 20, backgroundColor: 'rgba(252,249,248,0.95)', backdropFilter: 'blur(8px)', zIndex: 10 }}
      >
        <button
          onClick={handleTransfer}
          disabled={processing || done}
          className="w-full flex items-center justify-center shadow-lg active:scale-95 transition-all duration-150 rounded-full"
          style={{
            backgroundColor: done ? '#036e00' : '#6200a0',
            color: '#ffffff',
            height: 56,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          {processing ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              Processando...
            </div>
          ) : done ? (
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">check_circle</span>
              Enviado!
            </div>
          ) : 'Transferir agora'}
        </button>
        <p style={{ textAlign: 'center', fontSize: 12, color: '#4d4354', margin: 0 }}>
          Ao confirmar, você concorda com nossos{' '}
          <span style={{ color: '#6200a0', fontWeight: 600 }}>Termos de Uso</span>.
        </p>
      </footer>
    </div>
  );
}
