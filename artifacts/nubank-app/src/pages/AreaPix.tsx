import BottomNav from '../components/BottomNav';
import { Screen } from '../App';

interface AreaPixProps {
  navigate: (screen: Screen) => void;
}

const CONTACTS = [
  { name: 'Ricardo', color: '#820ad1', initials: 'RI', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTBVjWzrMwO3LP7pyuYqGgnst-WyPSooawMwr-t7uK7EoaqUyXudTgeYRg4iNIjDJfJCVH_7JKwgEN7OpjjRazJ4CO_1O3xkjhA10lV3rLFSsN6065ZPRl7Sw8cjxN_x7ELCwZsZ2L-waH26dQGh41Imi8CTiGAPFR3NU9I717QwbKBsVSvUErwM6IbuVtVKz3wN1Zl48XyW4mcKpHMEQyrgXmZlK4Lxg_7B8B7M3IzZomGCU1U0DUIvSw82KIXHVTn1s5LiwuGgo' },
  { name: 'Beatriz', color: '#036e00', initials: 'BE', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1u1XR0gALXLDqPlkUsenfIpdr_nVbonaf23s74lAWJB017aFPC8JrRX1XjGirNUNhhgmpUBjyYXfEMFRe0xQwjg1dhGTRquCFH507l2FFs4_S_BS0lK8e8dA5JKNbr0SKkin4SNPw4wN1d8yi0mvmnHpzdV5RX1tQBQiQ_l8b_DKoVobbxM0T5NEAe7GV54A-G7pj3Mfkeo1HP7BF7AeBi2_ML4g0_fOomVfkW1-2oE3Gx9pFwRnNgtITTowU_HW1utJjPUNtD9A' },
  { name: 'Lucas', color: '#86000c', initials: 'LU', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAT-sZ9MrNrs2Xi_MRgUNZZZBuv86Q6H94zGMoGX04FNQ7cWW7SnoHTRw_fJChjdUSG7khlsus-HfpkEd-IBb31NYfgfe91q4HNKfUeULWo7xj1e-74pU0Aouso6l99FXMc4cUaJe1Zkcn_hQl2d9UkI54_C_N6Hv7F3ET53VrDkZO5yG1nEQ3NcslUNTU6n93EEmOXJ_RBdgSHilLR6LXRiLyUyHGcG1VTtbHTdvqqESrD3_cf2SwIVqfVFZsmPgU8_yw4urtTtLE' },
  { name: 'Mariana', color: '#6200a0', initials: 'MA', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkia-3Yrsm_t8eVuQZSAasl-ZxKNjOwJTEX2g1cuyB0U2YpchuD6za5nDxoNPoXdk-jOAZJh-SIk2SDjU5bjCctspbu-Q2fX4_pefJfZVgp_pAb-cMPrz089S56_uac_n7QrJbyMWIxMhGZEBJcHOwDXdv4b4sfsn2WIkIB5_diuuOrTXn0fYDrsx5eH5MWEmneO5sjmY_yPdTERkdGdt7v7igQBJYnJ2f7Qq5AEfpLeNB9726DvBr9quUFrRV7ysq-Xv5LJqRGJ4' },
  { name: 'João Paulo', color: '#4d4354', initials: 'JP', img: '' },
];

export default function AreaPix({ navigate }: AreaPixProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b' }}>
      <header className="sticky top-0 z-50 flex justify-between items-center"
        style={{ backgroundColor: '#6200a0', paddingLeft: 20, paddingRight: 20, paddingTop: 16, paddingBottom: 16 }}>
        <button onClick={() => navigate('home')} className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>arrow_back</span>
        </button>
        <button className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all">
          <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>help</span>
        </button>
      </header>

      <main style={{ maxWidth: 448, margin: '0 auto', paddingBottom: 128 }}>
        <section style={{ paddingLeft: 20, paddingRight: 20, marginTop: 8, marginBottom: 24 }}>
          <h1 style={{ fontSize: 28, lineHeight: '34px', fontWeight: 600, color: '#1c1b1b', marginBottom: 8, marginTop: 0 }}>Área Pix</h1>
          <p style={{ fontSize: 16, lineHeight: '24px', color: '#4d4354', margin: 0 }}>
            Envie e receba pagamentos a qualquer hora e dia da semana, sem custo para pessoa física.
          </p>
        </section>

        {/* 2x2 Actions */}
        <section className="grid grid-cols-2 gap-3" style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <button
            onClick={() => navigate('chave')}
            className="rounded-xl flex flex-col items-start gap-2 hover:bg-surface-container transition-all active:scale-95 group"
            style={{ backgroundColor: '#f6f3f2', padding: 16 }}
          >
            <span className="material-symbols-outlined" style={{ color: '#6200a0', fontSize: 24 }}>qr_code_scanner</span>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Pagar</span>
          </button>
          <button
            onClick={() => navigate('chave')}
            className="rounded-xl flex flex-col items-start gap-2 hover:bg-surface-container transition-all active:scale-95 group"
            style={{ backgroundColor: '#f6f3f2', padding: 16 }}
          >
            <span className="material-symbols-outlined" style={{ color: '#6200a0', fontSize: 24 }}>send_money</span>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Transferir</span>
          </button>
          <button
            className="rounded-xl flex flex-col items-start gap-2 hover:bg-surface-container transition-all active:scale-95 group"
            style={{ backgroundColor: '#f6f3f2', padding: 16 }}
          >
            <span className="material-symbols-outlined" style={{ color: '#6200a0', fontSize: 24 }}>request_quote</span>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Cobrar</span>
          </button>
          <button
            className="rounded-xl flex flex-col items-start gap-2 hover:bg-surface-container transition-all active:scale-95 group"
            style={{ backgroundColor: '#f6f3f2', padding: 16 }}
          >
            <span className="material-symbols-outlined" style={{ color: '#6200a0', fontSize: 24 }}>key</span>
            <span style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b' }}>Minhas chaves</span>
          </button>
        </section>

        {/* List Links */}
        <section style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 24 }}>
          <button className="w-full flex items-center justify-between group hover:bg-surface-container-lowest transition-colors"
            style={{ paddingTop: 16, paddingBottom: 16, borderBottom: '1px solid #d0c2d7' }}>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>vpn_key</span>
              <span style={{ fontSize: 16, lineHeight: '24px', color: '#1c1b1b' }}>Registrar ou trazer chaves</span>
            </div>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386', fontSize: 18 }}>chevron_right</span>
          </button>
          <button className="w-full flex items-center justify-between group hover:bg-surface-container-lowest transition-colors"
            style={{ paddingTop: 16, paddingBottom: 16, borderBottom: '1px solid #d0c2d7' }}>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined" style={{ color: '#4d4354' }}>settings</span>
              <span style={{ fontSize: 16, lineHeight: '24px', color: '#1c1b1b' }}>Configurar Pix</span>
            </div>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: '#7f7386', fontSize: 18 }}>chevron_right</span>
          </button>
        </section>

        {/* Frequent Contacts */}
        <section style={{ marginTop: 24 }}>
          <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 16 }}>
            <h2 style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600, color: '#1c1b1b', margin: 0 }}>Contatos frequentes</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar" style={{ paddingLeft: 20, paddingRight: 20 }}>
            {CONTACTS.map(c => (
              <div key={c.name} onClick={() => navigate('chave')} className="flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform" style={{ minWidth: 72 }}>
                <div className="rounded-full overflow-hidden" style={{ width: 64, height: 64, border: `2px solid ${c.color}`, padding: 2, backgroundColor: '#ebe7e7' }}>
                  {c.img ? (
                    <img alt={c.name} src={c.img} className="w-full h-full object-cover rounded-full"
                      onError={e => {
                        e.currentTarget.style.display = 'none';
                        const fb = e.currentTarget.nextElementSibling as HTMLElement;
                        if (fb) fb.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div
                    className="w-full h-full items-center justify-center rounded-full"
                    style={{ backgroundColor: c.color, color: '#e4c0ff', fontSize: 18, fontWeight: 600, display: c.img ? 'none' : 'flex' }}
                  >
                    {c.initials}
                  </div>
                </div>
                <span style={{ fontSize: 12, lineHeight: '14px', fontWeight: 500, color: '#1c1b1b', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Security Banner */}
        <section style={{ paddingLeft: 20, paddingRight: 20, marginTop: 24 }}>
          <div className="rounded-2xl flex gap-4 items-center" style={{ backgroundColor: '#f6f3f2', padding: 16, border: '1px solid #d0c2d7' }}>
            <div className="rounded-full p-3 flex-shrink-0" style={{ backgroundColor: 'rgba(98,0,160,0.1)' }}>
              <span className="material-symbols-outlined" style={{ color: '#6200a0' }}>security</span>
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.01em', color: '#1c1b1b', margin: '0 0 4px' }}>Proteção Pix</h4>
              <p style={{ fontSize: 14, lineHeight: '20px', color: '#4d4354', margin: 0 }}>Ative seu limite diário e garanta mais segurança.</p>
            </div>
            <button style={{ color: '#6200a0', fontSize: 14, lineHeight: '16px', fontWeight: 600, padding: '4px 8px' }}>Ver</button>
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
