import { useRef, useState } from 'react';
import { useApp, formatCurrency } from '../contexts/AppContext';
import { Screen, PixTransferData } from '../App';

interface ComprovantePixProps {
  navigate: (screen: Screen) => void;
  pixData: PixTransferData;
}

function maskCPF(cpf: string): string {
  if (!cpf) return '***.***.***-**';
  const digits = cpf.replace(/\D/g, '');
  if (digits.length === 11) return `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**`;
  return cpf;
}

function fmtDate(now: Date): string {
  const months = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
  const d = String(now.getDate()).padStart(2, '0');
  const m = months[now.getMonth()];
  const y = now.getFullYear();
  const h = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  return `${d} ${m} ${y} - ${h}:${min}:${s}`;
}

function fmtValue(cents: number): string {
  const abs = Math.abs(cents);
  const reais = Math.floor(abs / 100);
  const centavos = abs % 100;
  return `R$ ${reais.toLocaleString('pt-BR')},${centavos.toString().padStart(2, '0')}`;
}

const NuLogo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, marginBottom: 24 }}>
    <span style={{ fontFamily: 'Hanken Grotesk, sans-serif', fontWeight: 800, fontSize: 22, color: '#1c1b1b', letterSpacing: '-1px', lineHeight: 1 }}>nu</span>
    <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#820ad1' }} />
  </div>
);

const Divider = () => (
  <div style={{ height: 1, backgroundColor: '#e5e5e5', margin: '0' }} />
);

const Row = ({ label, value, multiline }: { label: string; value: string; multiline?: boolean }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: multiline ? 'flex-start' : 'center', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
    <span style={{ fontSize: 14, color: '#666666', flexShrink: 0, marginRight: 12 }}>{label}</span>
    <span style={{ fontSize: 14, color: '#1c1b1b', fontWeight: 500, textAlign: 'right', wordBreak: 'break-all', maxWidth: '60%' }}>{value}</span>
  </div>
);

const SectionLabel = ({ children }: { children: string }) => (
  <div style={{ padding: '16px 0 4px' }}>
    <span style={{ fontSize: 12, color: '#999999', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{children}</span>
  </div>
);

export default function ComprovantePix({ navigate, pixData }: ComprovantePixProps) {
  const { config } = useApp();
  const receiptRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const now = new Date();
  const dateStr = fmtDate(now);
  const e2eId = pixData.e2eId || 'E00000000000000000000000000000001';
  const instName = pixData.recipientBank === 'Nubank' ? 'NU PAGAMENTOS - IP' : pixData.recipientBank.toUpperCase();
  const originInst = 'NU PAGAMENTOS - IP';

  const handleExportPDF = async () => {
    if (!receiptRef.current || exporting) return;
    setExporting(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      const el = receiptRef.current;
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgW = 210; // A4 width in mm
      const imgH = (canvas.height * imgW) / canvas.width;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      let posY = 0;
      const pageH = pdf.internal.pageSize.getHeight();

      if (imgH <= pageH) {
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgW, imgH);
      } else {
        let remaining = imgH;
        while (remaining > 0) {
          const sliceH = Math.min(remaining, pageH);
          const sourceY = ((imgH - remaining) / imgH) * canvas.height;
          const sourceH = (sliceH / imgH) * canvas.height;
          const sliceCanvas = document.createElement('canvas');
          sliceCanvas.width = canvas.width;
          sliceCanvas.height = sourceH;
          const ctx = sliceCanvas.getContext('2d')!;
          ctx.drawImage(canvas, 0, sourceY, canvas.width, sourceH, 0, 0, canvas.width, sourceH);
          if (posY > 0) pdf.addPage();
          pdf.addImage(sliceCanvas.toDataURL('image/png'), 'PNG', 0, 0, imgW, sliceH);
          remaining -= sliceH;
          posY += sliceH;
        }
      }

      pdf.save(`comprovante-pix-${Date.now()}.pdf`);
    } catch (e) {
      console.error(e);
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    const text = [
      'Comprovante de transferência',
      dateStr,
      '',
      `Valor: ${fmtValue(pixData.amount)}`,
      'Tipo de transferência: Pix',
      `ID da transação: ${e2eId}`,
      '',
      'Destino',
      `Nome: ${pixData.recipientName}`,
      `Instituição: ${instName}`,
      `Agência: ${pixData.recipientAgencia || '0001'}`,
      `Conta: ${pixData.recipientAccount}`,
      'Tipo de conta: Conta corrente',
      '',
      'Origem',
      `Nome: ${config.accountName}`,
      `Instituição: ${originInst}`,
      `Agência: ${config.accountAgencia || '0001'}`,
      `Conta: ${config.accountNumber}`,
      `CPF: ${maskCPF(config.accountCPF)}`,
    ].join('\n');
    if (navigator.share) {
      try { await navigator.share({ title: 'Comprovante Pix', text }); } catch {}
    } else {
      await navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <header className="flex justify-between items-center px-5 py-4" style={{ backgroundColor: '#6200a0' }}>
        <button onClick={() => navigate('home')}
          className="flex items-center justify-center p-2 rounded-full hover:bg-white/10 active:scale-95">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>close</span>
        </button>
        <span style={{ fontSize: 17, fontWeight: 700, color: '#ffffff' }}>Comprovante</span>
        <button onClick={handleShare}
          className="flex items-center justify-center p-2 rounded-full hover:bg-white/10 active:scale-95">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>share</span>
        </button>
      </header>

      {/* Scrollable receipt */}
      <main className="flex-1 overflow-y-auto" style={{ padding: '16px 16px 32px' }}>
        {/* The receipt card — exactly like Nubank's */}
        <div ref={receiptRef} style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: '28px 24px 24px', boxShadow: '0 1px 6px rgba(0,0,0,0.10)' }}>
          <NuLogo />

          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1c1b1b', margin: '0 0 6px', lineHeight: 1.2 }}>
            Comprovante de transferência
          </h1>
          <p style={{ fontSize: 14, color: '#666666', margin: '0 0 20px', fontWeight: 500 }}>{dateStr}</p>

          <Divider />

          <Row label="Valor" value={fmtValue(pixData.amount)} />
          <Row label="Tipo de transferência" value="Pix" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 14, color: '#666666', flexShrink: 0, marginRight: 12 }}>ID da<br />transação</span>
            <span style={{ fontSize: 13, color: '#1c1b1b', fontWeight: 500, textAlign: 'right', wordBreak: 'break-all', maxWidth: '65%', fontFamily: 'monospace' }}>{e2eId}</span>
          </div>

          <Divider />
          <SectionLabel>Destino</SectionLabel>

          <Row label="Nome" value={pixData.recipientName} />
          <Row label="Instituição" value={instName} />
          <Row label="Agência" value={pixData.recipientAgencia || '0001'} />
          <Row label="Conta" value={pixData.recipientAccount || '00000000-1'} />
          <Row label="Tipo de conta" value="Conta corrente" />

          <Divider />
          <SectionLabel>Origem</SectionLabel>

          <Row label="Nome" value={config.accountName} />
          <Row label="Instituição" value={originInst} />
          <Row label="Agência" value={config.accountAgencia || '0001'} />
          <Row label="Conta" value={config.accountNumber || '00000000-0'} />
          <Row label="CPF" value={maskCPF(config.accountCPF)} />

          <Divider />

          {/* Footer legal */}
          <div style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p style={{ fontSize: 13, color: '#1c1b1b', fontWeight: 600, margin: 0, lineHeight: 1.4 }}>
              Nu Pagamentos S.A. - Instituição de Pagamento
            </p>
            <p style={{ fontSize: 13, color: '#666666', margin: 0 }}>CNPJ 18.236.120/0001-58</p>
            <p style={{ fontSize: 12, color: '#666666', margin: 0, lineHeight: 1.5 }}>
              ID da transação: {e2eId}
            </p>
            <p style={{ fontSize: 12, color: '#666666', margin: 0, lineHeight: 1.5 }}>
              Estamos aqui para ajudar se você tiver alguma dúvida.
            </p>
            <button
              onClick={() => {}}
              style={{ alignSelf: 'flex-start', color: '#820ad1', fontSize: 14, fontWeight: 700, background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
            >
              Me ajuda →
            </button>
            <div style={{ marginTop: 8, padding: '12px 0', borderTop: '1px solid #f0f0f0' }}>
              <p style={{ fontSize: 11, color: '#999999', margin: 0, lineHeight: 1.6 }}>
                Ouvidoria: 0800 887 0463 ou demais canais em nubank.com.br/contatos#ouvidoria (Atendimento das 8h às 18h em dias úteis).
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-3 mt-5">
          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="w-full flex items-center justify-center gap-2 rounded-full active:scale-95 transition-all"
            style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 54, fontSize: 15, fontWeight: 600, opacity: exporting ? 0.7 : 1 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
              {exporting ? 'hourglass_empty' : 'picture_as_pdf'}
            </span>
            {exporting ? 'Gerando PDF...' : 'Exportar como PDF'}
          </button>
          <button
            onClick={handleShare}
            className="w-full flex items-center justify-center gap-2 rounded-full active:scale-95 transition-all"
            style={{ backgroundColor: '#f0edec', color: '#6200a0', height: 54, fontSize: 15, fontWeight: 600 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>share</span>
            Compartilhar comprovante
          </button>
          <button
            onClick={() => navigate('pix')}
            className="w-full flex items-center justify-center gap-2 rounded-full active:scale-95 transition-all"
            style={{ backgroundColor: 'transparent', color: '#6200a0', height: 54, fontSize: 15, fontWeight: 600 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>add</span>
            Novo pagamento
          </button>
        </div>
      </main>
    </div>
  );
}
