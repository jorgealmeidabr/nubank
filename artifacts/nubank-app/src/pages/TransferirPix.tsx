import { useState } from 'react';
import { useApp, formatCurrency, genE2EId } from '../contexts/AppContext';
import { Screen } from '../App';

interface TransferirPixProps {
  navigate: (screen: Screen) => void;
  recipientName: string;
  onSetAmount: (amount: number, e2eId: string) => void;
}

function displayCurrency(raw: string): string {
  if (!raw || raw === '0') return '0,00';
  const val = parseInt(raw);
  const reais = Math.floor(val / 100);
  const centavos = val % 100;
  return `${reais.toLocaleString('pt-BR')},${centavos.toString().padStart(2, '0')}`;
}

export default function TransferirPix({ navigate, recipientName, onSetAmount }: TransferirPixProps) {
  const { config } = useApp();
  const [raw, setRaw] = useState('');

  const hasValue = raw && parseInt(raw) > 0;

  const handleKey = (key: string) => {
    if (key === 'backspace') {
      setRaw(v => v.slice(0, -1));
    } else {
      setRaw(v => {
        if (v.length >= 12) return v;
        const next = v + key;
        return parseInt(next).toString();
      });
    }
  };

  const handleContinue = () => {
    if (!hasValue) return;
    onSetAmount(parseInt(raw), genE2EId());
    navigate('revisar');
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ color: '#1c1b1b', backgroundColor: '#ffffff' }}>
      <header className="flex justify-between items-center w-full px-5 py-4 fixed top-0 z-20" style={{ backgroundColor: '#820ad1' }}>
        <button aria-label="Voltar" onClick={() => navigate('chave')} className="p-2 -ml-2 hover:opacity-80 active:scale-95 transition-all">
          <span className="material-symbols-outlined" style={{ color: '#ffffff', fontSize: 24 }}>close</span>
        </button>
        <button aria-label="Ajuda" className="p-2 -mr-2 hover:opacity-80 active:scale-95 transition-all">
          <span className="material-symbols-outlined" style={{ color: '#ffffff', fontSize: 24 }}>help_outline</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col justify-start" style={{ paddingTop: 80, paddingBottom: 360, paddingLeft: 20, paddingRight: 20 }}>
        {recipientName && (
          <div className="flex items-center gap-3 mb-4 mt-4 rounded-2xl px-4 py-3" style={{ backgroundColor: '#f6f3f2' }}>
            <div className="rounded-full flex items-center justify-center flex-shrink-0"
              style={{ width: 40, height: 40, backgroundColor: 'rgba(130,10,209,0.15)' }}>
              <span className="material-symbols-outlined" style={{ color: '#820ad1', fontSize: 20 }}>person</span>
            </div>
            <div>
              <p style={{ fontSize: 13, color: '#4d4354', margin: 0 }}>Transferindo para</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>{recipientName}</p>
            </div>
          </div>
        )}

        <h1 style={{ fontSize: 22, lineHeight: '28px', fontWeight: 700, marginTop: 16, marginBottom: 32, color: '#1c1b1b' }}>
          Qual é o valor da transferência?
        </h1>
        <div className="flex flex-col">
          <div className="flex items-center">
            <span style={{ fontSize: 28, lineHeight: '34px', fontWeight: 600, color: '#4d4354', marginRight: 4 }}>R$</span>
            <span
              className={hasValue ? '' : 'cursor-blink'}
              style={{ fontSize: 28, lineHeight: '34px', fontWeight: 600, color: hasValue ? '#1c1b1b' : '#4d4354', minWidth: 4 }}
            >
              {displayCurrency(raw)}
            </span>
          </div>
          <p className="flex items-center" style={{ fontSize: 14, lineHeight: '20px', color: '#4d4354', marginTop: 16 }}>
            <span style={{ fontWeight: 700, color: '#1c1b1b', marginRight: 4 }}>Saldo disponível:</span>
            {formatCurrency(config.balance)}
          </p>
        </div>
      </main>

      <section className="fixed bottom-0 left-0 w-full z-30 flex flex-col items-center" style={{ backgroundColor: '#ffffff' }}>
        <div className="w-full flex justify-end" style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <button
            onClick={handleContinue}
            disabled={!hasValue}
            className="rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all"
            style={{
              width: 56, height: 56,
              backgroundColor: '#6200a0',
              opacity: hasValue ? 1 : 0.4,
              cursor: hasValue ? 'pointer' : 'not-allowed',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#ffffff', fontVariationSettings: '"wght" 700' }}>arrow_forward</span>
          </button>
        </div>
        <div className="w-full grid grid-cols-3" style={{ paddingTop: 8, paddingBottom: 24, backgroundColor: '#ffffff' }}>
          {['1','2','3','4','5','6','7','8','9'].map(k => (
            <button key={k} onClick={() => handleKey(k)}
              className="keypad-button flex justify-center items-center transition-all duration-150"
              style={{ paddingTop: 24, paddingBottom: 24, fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b' }}>
              {k}
            </button>
          ))}
          <div style={{ paddingTop: 24, paddingBottom: 24 }} />
          <button onClick={() => handleKey('0')}
            className="keypad-button flex justify-center items-center transition-all duration-150"
            style={{ paddingTop: 24, paddingBottom: 24, fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b' }}>
            0
          </button>
          <button onClick={() => handleKey('backspace')}
            className="keypad-button flex justify-center items-center transition-all duration-150"
            style={{ paddingTop: 24, paddingBottom: 24 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#1c1b1b' }}>backspace</span>
          </button>
        </div>
      </section>
    </div>
  );
}
