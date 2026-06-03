import { useState, useRef, useEffect } from 'react';
import { Screen } from '../App';

interface DigitarChaveProps {
  navigate: (screen: Screen) => void;
  onSetRecipient: (name: string, key: string, cpf: string, bank: string, agencia?: string) => void;
}

const BANKS = [
  'Nubank', 'Banco do Brasil', 'Bradesco', 'Itaú', 'Caixa Econômica',
  'Santander', 'Inter', 'C6 Bank', 'Sicredi', 'Safra', 'Outro',
];

export default function DigitarChave({ navigate, onSetRecipient }: DigitarChaveProps) {
  const [name, setName] = useState('');
  const [key, setKey] = useState('');
  const [cpf, setCpf] = useState('');
  const [bank, setBank] = useState('Nubank');
  const [showQR, setShowQR] = useState(false);
  const [qrError, setQrError] = useState('');
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scannerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const canContinue = name.trim().length > 0;

  const handleContinue = () => {
    if (!canContinue) return;
    onSetRecipient(name.trim(), key.trim(), cpf.trim(), bank);
    navigate('transferir');
  };

  const stopScanner = () => {
    if (scannerRef.current) { clearInterval(scannerRef.current); scannerRef.current = null; }
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
    setScanning(false);
  };

  const parseQRData = (data: string) => {
    let parsedKey = data.trim();
    let parsedName = '';
    const nameMatch = data.match(/59([0-9]{2})([^6]+)/);
    const keyMatch = data.match(/01([0-9]{2})([^\0]+)/);
    if (nameMatch) parsedName = nameMatch[2];
    if (keyMatch) parsedKey = keyMatch[2];
    setKey(parsedKey);
    if (parsedName) setName(parsedName);
  };

  const startScanner = async () => {
    setQrError('');
    setScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
      if ('BarcodeDetector' in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const detector = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
        scannerRef.current = setInterval(async () => {
          if (!videoRef.current) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0) {
              stopScanner(); setShowQR(false);
              parseQRData(barcodes[0].rawValue as string);
            }
          } catch {}
        }, 300);
      } else {
        import('jsqr').then(({ default: jsQR }) => {
          scannerRef.current = setInterval(() => {
            if (!videoRef.current || !canvasRef.current) return;
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx || video.videoWidth === 0) return;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);
            if (code) { stopScanner(); setShowQR(false); parseQRData(code.data); }
          }, 300);
        }).catch(() => { setQrError('Scanner não suportado neste navegador.'); setScanning(false); });
      }
    } catch {
      setQrError('Permissão de câmera negada ou não disponível.');
      setScanning(false);
    }
  };

  useEffect(() => { return () => { stopScanner(); }; }, []);

  const inputStyle = {
    backgroundColor: '#f0edec', border: '2px solid transparent', borderRadius: 12,
    padding: '14px 16px', fontSize: 16, color: '#1c1b1b', width: '100%', outline: 'none',
  };

  if (showQR) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#000000' }}>
        <header className="flex items-center justify-between px-5 py-4" style={{ backgroundColor: '#1c1b1b' }}>
          <button onClick={() => { stopScanner(); setShowQR(false); }} className="active:scale-95">
            <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>close</span>
          </button>
          <span style={{ color: '#ffffff', fontSize: 17, fontWeight: 600 }}>Ler QR Code Pix</span>
          <div style={{ width: 24 }} />
        </header>
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-4">
          <div style={{ position: 'relative', width: '100%', maxWidth: 360 }}>
            <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', borderRadius: 16, display: 'block' }} />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, borderRadius: 16, border: '2px solid rgba(130,10,209,0.7)', boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)' }} />
            {[
              { top: 12, left: 12, borderTop: '3px solid #820ad1', borderLeft: '3px solid #820ad1' },
              { top: 12, right: 12, borderTop: '3px solid #820ad1', borderRight: '3px solid #820ad1' },
              { bottom: 12, left: 12, borderBottom: '3px solid #820ad1', borderLeft: '3px solid #820ad1' },
              { bottom: 12, right: 12, borderBottom: '3px solid #820ad1', borderRight: '3px solid #820ad1' },
            ].map((s, i) => <div key={i} style={{ position: 'absolute', width: 24, height: 24, ...s }} />)}
          </div>
          {!scanning && (
            <button onClick={startScanner} className="rounded-full px-8 flex items-center gap-2 active:scale-95"
              style={{ backgroundColor: '#820ad1', color: '#ffffff', height: 52, fontSize: 16, fontWeight: 600 }}>
              <span className="material-symbols-outlined">qr_code_scanner</span>
              Iniciar câmera
            </button>
          )}
          {scanning && <p style={{ color: '#ffffff', fontSize: 14 }}>Aponte para o QR Code Pix...</p>}
          {qrError && (
            <div className="mx-5 rounded-xl px-4 py-3" style={{ backgroundColor: 'rgba(255,100,100,0.2)' }}>
              <p style={{ color: '#ff8080', fontSize: 14, textAlign: 'center' }}>{qrError}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#fcf9f8' }}>
      <header className="flex items-center px-5 py-4" style={{ backgroundColor: '#6200a0' }}>
        <button onClick={() => navigate('pix')} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 active:scale-95">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>close</span>
        </button>
        <span style={{ color: '#ffffff', fontSize: 18, fontWeight: 700, marginLeft: 8 }}>Transferir via Pix</span>
      </header>

      <main className="flex-1 px-5 py-6 flex flex-col gap-5 max-w-lg mx-auto w-full" style={{ paddingBottom: 120 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Para quem você vai transferir?</h1>

        <button
          onClick={() => { setShowQR(true); setTimeout(startScanner, 300); }}
          className="w-full rounded-2xl flex items-center gap-4 active:scale-95 transition-all"
          style={{ backgroundColor: '#f0edec', padding: '16px 20px', border: '2px dashed #d0c2d7' }}>
          <div className="rounded-full flex items-center justify-center flex-shrink-0"
            style={{ width: 48, height: 48, backgroundColor: 'rgba(130,10,209,0.1)' }}>
            <span className="material-symbols-outlined" style={{ color: '#820ad1', fontSize: 24 }}>qr_code_scanner</span>
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Escanear QR Code</p>
            <p style={{ fontSize: 13, color: '#4d4354', margin: '2px 0 0' }}>Aponte a câmera para o QR Code Pix</p>
          </div>
        </button>

        <div className="flex items-center gap-3">
          <div style={{ flex: 1, height: 1, backgroundColor: '#d0c2d7' }} />
          <span style={{ fontSize: 13, color: '#7f7386' }}>ou preencha manualmente</span>
          <div style={{ flex: 1, height: 1, backgroundColor: '#d0c2d7' }} />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#4d4354', marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Nome do destinatário *
            </label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Ex: João da Silva" style={inputStyle}
              onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
              onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#4d4354', marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Chave Pix (CPF, e-mail, telefone ou chave aleatória)
            </label>
            <input value={key} onChange={e => setKey(e.target.value)} placeholder="Ex: 123.456.789-00"
              autoCapitalize="none" style={inputStyle}
              onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
              onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#4d4354', marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              CPF do destinatário
            </label>
            <input value={cpf} onChange={e => setCpf(e.target.value)} placeholder="Ex: 123.456.789-00" style={inputStyle}
              onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
              onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#4d4354', marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Banco
            </label>
            <select value={bank} onChange={e => setBank(e.target.value)}
              style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
              onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
              onBlur={e => e.currentTarget.style.borderColor = 'transparent'}>
              {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-5"
        style={{ backgroundColor: 'rgba(252,249,248,0.95)', backdropFilter: 'blur(8px)' }}>
        <button onClick={handleContinue} disabled={!canContinue}
          className="w-full rounded-full flex items-center justify-center gap-2 active:scale-95 transition-all"
          style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 56, fontSize: 17, fontWeight: 600, opacity: canContinue ? 1 : 0.4 }}>
          Continuar
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
}
