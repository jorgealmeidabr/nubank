import { useEffect, useState } from 'react';
import { useApp, formatCurrency } from '../contexts/AppContext';

export default function PixNotification() {
  const { incomingPix, clearIncomingPix } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (incomingPix) {
      setVisible(true);
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(clearIncomingPix, 400);
      }, 5000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [incomingPix, clearIncomingPix]);

  if (!incomingPix) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[200] flex justify-center pix-notification-enter`}
      style={{ paddingTop: 'env(safe-area-inset-top, 16px)', paddingLeft: 12, paddingRight: 12, marginTop: 8 }}
    >
      <div
        className="w-full max-w-sm rounded-2xl shadow-2xl flex items-center gap-3"
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #d0c2d7',
          padding: '14px 16px',
          transition: 'opacity 0.3s',
          opacity: visible ? 1 : 0,
        }}
        onClick={() => { setVisible(false); setTimeout(clearIncomingPix, 300); }}
      >
        <div className="rounded-full flex items-center justify-center flex-shrink-0"
          style={{ width: 44, height: 44, backgroundColor: '#820ad1' }}>
          <span className="material-symbols-outlined" style={{ color: '#ffffff', fontVariationSettings: '"FILL" 1', fontSize: 22 }}>payments</span>
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Pix recebido!</p>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#6200a0', margin: '2px 0 0' }}>{formatCurrency(incomingPix.amount)}</p>
          <p style={{ fontSize: 12, color: '#4d4354', margin: 0 }}>de {incomingPix.senderName}</p>
        </div>
        <button style={{ color: '#7f7386', padding: 4 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
        </button>
      </div>
    </div>
  );
}
