import { useState } from 'react';
import { useApp, User, PixNotificationConfig, formatCurrency } from '../contexts/AppContext';

interface AdminProps {
  onBack: () => void;
}

function genId() { return Math.random().toString(36).slice(2); }

export default function Admin({ onBack }: AdminProps) {
  const { config, setConfig, users, setUsers, pixNotifications, setPixNotifications, logout, notifPermission, requestNotifPermission } = useApp();
  const [tab, setTab] = useState<'conta' | 'usuarios' | 'pix'>('conta');

  const [name, setName] = useState(config.accountName);
  const [accountCPF, setAccountCPF] = useState(config.accountCPF || '');
  const [accountNumber, setAccountNumber] = useState(config.accountNumber || '');
  const [accountAgencia, setAccountAgencia] = useState(config.accountAgencia || '0001');
  const [balance, setBalance] = useState((config.balance / 100).toFixed(2).replace('.', ','));
  const [ccBalance, setCcBalance] = useState((config.creditCardBalance / 100).toFixed(2).replace('.', ','));
  const [creditLimit, setCreditLimit] = useState((config.creditLimit / 100).toFixed(2).replace('.', ','));
  const [configSaved, setConfigSaved] = useState(false);

  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newIsAdmin, setNewIsAdmin] = useState(false);

  const [pixSender, setPixSender] = useState('');
  const [pixAmount, setPixAmount] = useState('');
  const [pixDelay, setPixDelay] = useState('30');
  const [testSent, setTestSent] = useState(false);

  function parseBRL(s: string): number {
    const clean = s.replace(/\./g, '').replace(',', '.');
    const n = parseFloat(clean);
    return isNaN(n) ? 0 : Math.round(n * 100);
  }

  const saveConfig = () => {
    setConfig({
      accountName: name,
      accountCPF,
      accountNumber,
      accountAgencia,
      balance: parseBRL(balance),
      creditCardBalance: parseBRL(ccBalance),
      creditLimit: parseBRL(creditLimit),
    });
    setConfigSaved(true);
    setTimeout(() => setConfigSaved(false), 2000);
  };

  const addUser = () => {
    if (!newUsername || !newPassword) return;
    const u: User = {
      id: genId(),
      username: newUsername,
      password: newPassword,
      displayName: newDisplayName || newUsername,
      isActive: true,
      isAdmin: newIsAdmin,
    };
    setUsers([...users, u]);
    setNewUsername(''); setNewPassword(''); setNewDisplayName(''); setNewIsAdmin(false);
  };

  const toggleUser = (id: string) => setUsers(users.map(u => u.id === id ? { ...u, isActive: !u.isActive } : u));
  const removeUser = (id: string) => setUsers(users.filter(u => u.id !== id));

  const addPixNotif = () => {
    if (!pixSender || !pixAmount) return;
    const n: PixNotificationConfig = {
      id: genId(),
      senderName: pixSender,
      amount: parseBRL(pixAmount),
      delaySeconds: parseInt(pixDelay) || 30,
      enabled: true,
    };
    setPixNotifications([...pixNotifications, n]);
    setPixSender(''); setPixAmount(''); setPixDelay('30');
  };

  const togglePixNotif = (id: string) => setPixNotifications(pixNotifications.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
  const removePixNotif = (id: string) => setPixNotifications(pixNotifications.filter(n => n.id !== id));

  const sendTestNotif = async () => {
    if (notifPermission !== 'granted') { await requestNotifPermission(); return; }
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'SHOW_NOTIFICATION', title: '💸 Pix recebido!', body: 'Teste — R$ 100,00 de Admin' });
      } else {
        new Notification('💸 Pix recebido!', { body: 'Teste — R$ 100,00 de Admin', icon: '/icons/icon-192.png' });
      }
      setTestSent(true);
      setTimeout(() => setTestSent(false), 2500);
    } catch {}
  };

  const inputStyle = {
    backgroundColor: '#f0edec', border: '2px solid transparent', borderRadius: 12,
    padding: '12px 14px', fontSize: 15, color: '#1c1b1b', width: '100%', outline: 'none',
  };
  const labelStyle = { fontSize: 12, fontWeight: 500 as const, color: '#4d4354', marginBottom: 6, display: 'block' as const };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#fcf9f8' }}>
      <header className="sticky top-0 z-50 flex justify-between items-center px-5 py-4" style={{ backgroundColor: '#6200a0' }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="hover:opacity-80 active:scale-95 transition-all">
            <span className="material-symbols-outlined" style={{ color: '#ffffff' }}>arrow_back</span>
          </button>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#ffffff' }}>Painel Admin</span>
        </div>
        <button onClick={logout} className="flex items-center gap-1 rounded-full px-3 py-1 hover:bg-white/10 active:scale-95"
          style={{ color: '#e4c0ff', fontSize: 13, fontWeight: 600 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>logout</span>
          Sair
        </button>
      </header>

      <div className="flex border-b" style={{ borderColor: '#d0c2d7', backgroundColor: '#fcf9f8' }}>
        {(['conta', 'usuarios', 'pix'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className="flex-1 py-3 transition-colors"
            style={{ fontSize: 13, fontWeight: 600, color: tab === t ? '#6200a0' : '#4d4354', borderBottom: tab === t ? '2px solid #6200a0' : '2px solid transparent' }}>
            {t === 'conta' ? 'Conta' : t === 'usuarios' ? 'Usuários' : 'Pix Notif.'}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-y-auto px-5 py-6 max-w-lg mx-auto w-full" style={{ paddingBottom: 48 }}>

        {/* === CONTA TAB === */}
        {tab === 'conta' && (
          <div className="flex flex-col gap-5">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Configurar conta</h2>
            <p style={{ fontSize: 13, color: '#4d4354', margin: 0 }}>Estas informações aparecem no app e nos comprovantes.</p>

            <div><label style={labelStyle}>Nome do titular</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Ex: João Silva" style={inputStyle}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>

            <div><label style={labelStyle}>CPF do titular</label>
              <input value={accountCPF} onChange={e => setAccountCPF(e.target.value)} placeholder="Ex: 000.000.000-00" style={inputStyle}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
              <p style={{ fontSize: 11, color: '#7f7386', marginTop: 4 }}>Aparece mascarado no comprovante</p></div>

            <div className="grid grid-cols-2 gap-3">
              <div><label style={labelStyle}>Agência</label>
                <input value={accountAgencia} onChange={e => setAccountAgencia(e.target.value)} placeholder="0001" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <div><label style={labelStyle}>Número da conta</label>
                <input value={accountNumber} onChange={e => setAccountNumber(e.target.value)} placeholder="20939559-2" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
            </div>

            <div><label style={labelStyle}>Saldo da conta (R$)</label>
              <input value={balance} onChange={e => setBalance(e.target.value)} placeholder="Ex: 1.250,00" style={inputStyle}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
              <p style={{ fontSize: 11, color: '#7f7386', marginTop: 4 }}>Atual: {formatCurrency(config.balance)}</p></div>

            <div><label style={labelStyle}>Fatura do cartão (R$)</label>
              <input value={ccBalance} onChange={e => setCcBalance(e.target.value)} placeholder="Ex: 542,80" style={inputStyle}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>

            <div><label style={labelStyle}>Limite total do cartão (R$)</label>
              <input value={creditLimit} onChange={e => setCreditLimit(e.target.value)} placeholder="Ex: 6.000,00" style={inputStyle}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>

            <button onClick={saveConfig} className="w-full rounded-full flex items-center justify-center gap-2 active:scale-95 transition-all"
              style={{ backgroundColor: configSaved ? '#036e00' : '#6200a0', color: '#ffffff', height: 52, fontSize: 15, fontWeight: 600 }}>
              {configSaved ? <><span className="material-symbols-outlined" style={{ fontSize: 18 }}>check_circle</span> Salvo!</> : 'Salvar configurações'}
            </button>
          </div>
        )}

        {/* === USUÁRIOS TAB === */}
        {tab === 'usuarios' && (
          <div className="flex flex-col gap-5">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Gerenciar usuários</h2>
            <p style={{ fontSize: 13, color: '#4d4354', margin: 0 }}>
              Admin controla 100% quem pode acessar o app. Usuários bloqueados não conseguem fazer login.
            </p>

            <div className="rounded-xl flex flex-col gap-3 p-4" style={{ backgroundColor: '#ffffff', border: '1px solid #d0c2d7' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Adicionar usuário</p>
              <div><label style={labelStyle}>Nome de exibição</label>
                <input value={newDisplayName} onChange={e => setNewDisplayName(e.target.value)} placeholder="Ex: Maria Silva" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <div><label style={labelStyle}>E-mail ou usuário</label>
                <input value={newUsername} onChange={e => setNewUsername(e.target.value)} placeholder="Ex: maria@email.com" style={inputStyle}
                  autoCapitalize="none" onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <div><label style={labelStyle}>Senha</label>
                <input value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Ex: senha123" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={newIsAdmin} onChange={e => setNewIsAdmin(e.target.checked)} style={{ width: 18, height: 18, accentColor: '#6200a0' }} />
                <span style={{ fontSize: 14, color: '#1c1b1b' }}>Acesso de administrador</span>
              </label>
              <button onClick={addUser} disabled={!newUsername || !newPassword}
                className="w-full rounded-full flex items-center justify-center gap-2 active:scale-95"
                style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 44, fontSize: 14, fontWeight: 600, opacity: (!newUsername || !newPassword) ? 0.5 : 1 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>person_add</span>
                Adicionar
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {users.map(u => (
                <div key={u.id} className="rounded-xl flex items-center gap-3 p-4" style={{ backgroundColor: '#ffffff', border: '1px solid #d0c2d7' }}>
                  <div className="rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ width: 40, height: 40, backgroundColor: u.isAdmin ? '#820ad1' : '#f0edec' }}>
                    <span className="material-symbols-outlined" style={{ color: u.isAdmin ? '#ffffff' : '#4d4354', fontSize: 20 }}>
                      {u.isAdmin ? 'admin_panel_settings' : 'person'}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 15, fontWeight: 600, color: '#1c1b1b', margin: 0 }}>{u.displayName}</p>
                    <p style={{ fontSize: 12, color: '#4d4354', margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {u.username} {u.isAdmin ? '• Admin' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => toggleUser(u.id)}
                      className="rounded-full px-3 py-1 text-xs font-semibold active:scale-95"
                      style={{ backgroundColor: u.isActive ? 'rgba(3,110,0,0.1)' : 'rgba(186,26,26,0.1)', color: u.isActive ? '#036e00' : '#ba1a1a' }}>
                      {u.isActive ? 'Ativo' : 'Bloqueado'}
                    </button>
                    <button onClick={() => removeUser(u.id)} className="p-1 hover:opacity-70 active:scale-95">
                      <span className="material-symbols-outlined" style={{ color: '#ba1a1a', fontSize: 20 }}>delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === PIX NOTIF TAB === */}
        {tab === 'pix' && (
          <div className="flex flex-col gap-5">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Notificações Pix recebido</h2>
            <p style={{ fontSize: 13, color: '#4d4354', margin: 0 }}>
              Configure Pix que aparecem no celular do usuário após o login, com nome e valor personalizados.
            </p>

            {/* Notification permission */}
            <div className="rounded-xl p-4 flex flex-col gap-3"
              style={{ backgroundColor: notifPermission === 'granted' ? 'rgba(3,110,0,0.07)' : 'rgba(130,10,209,0.07)', border: `1px solid ${notifPermission === 'granted' ? 'rgba(3,110,0,0.2)' : '#d0c2d7'}` }}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ color: notifPermission === 'granted' ? '#036e00' : '#820ad1', fontSize: 22, fontVariationSettings: '"FILL" 1' }}>
                  {notifPermission === 'granted' ? 'notifications_active' : 'notifications'}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#1c1b1b', margin: 0 }}>
                    Notificações nativas {notifPermission === 'granted' ? '✓ Ativadas' : notifPermission === 'denied' ? '✗ Bloqueadas' : '— Desativadas'}
                  </p>
                  <p style={{ fontSize: 12, color: '#4d4354', margin: '2px 0 0' }}>
                    {notifPermission === 'granted' ? 'Pix aparece no celular mesmo com app minimizado.'
                      : notifPermission === 'denied' ? 'Desbloqueie nas configurações do navegador.'
                      : 'Ative para notificações nativas no celular.'}
                  </p>
                </div>
              </div>
              {notifPermission !== 'granted' && notifPermission !== 'denied' && (
                <button onClick={requestNotifPermission} className="rounded-full flex items-center justify-center gap-2 active:scale-95"
                  style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 40, fontSize: 13, fontWeight: 600 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }}>notifications</span>
                  Ativar notificações
                </button>
              )}
              {notifPermission === 'granted' && (
                <button onClick={sendTestNotif} className="rounded-full flex items-center justify-center gap-2 active:scale-95"
                  style={{ backgroundColor: testSent ? '#036e00' : '#6200a0', color: '#ffffff', height: 40, fontSize: 13, fontWeight: 600 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{testSent ? 'check' : 'send'}</span>
                  {testSent ? 'Enviada!' : 'Testar notificação'}
                </button>
              )}
            </div>

            {/* Add notif form */}
            <div className="rounded-xl flex flex-col gap-3 p-4" style={{ backgroundColor: '#ffffff', border: '1px solid #d0c2d7' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1c1b1b', margin: 0 }}>Agendar Pix recebido</p>
              <div><label style={labelStyle}>Nome do remetente</label>
                <input value={pixSender} onChange={e => setPixSender(e.target.value)} placeholder="Ex: Ricardo Alves" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <div><label style={labelStyle}>Valor (R$)</label>
                <input value={pixAmount} onChange={e => setPixAmount(e.target.value)} placeholder="Ex: 150,00" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} /></div>
              <div><label style={labelStyle}>Após quantos segundos do login</label>
                <input value={pixDelay} onChange={e => setPixDelay(e.target.value)} type="number" min="1" max="3600" placeholder="30" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = '#820ad1'} onBlur={e => e.currentTarget.style.borderColor = 'transparent'} />
                <p style={{ fontSize: 11, color: '#7f7386', marginTop: 4 }}>
                  O usuário recebe o Pix {pixDelay}s após fazer login.
                </p></div>
              <button onClick={addPixNotif} disabled={!pixSender || !pixAmount}
                className="w-full rounded-full flex items-center justify-center gap-2 active:scale-95"
                style={{ backgroundColor: '#6200a0', color: '#ffffff', height: 44, fontSize: 14, fontWeight: 600, opacity: (!pixSender || !pixAmount) ? 0.5 : 1 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add_alert</span>
                Agendar notificação
              </button>
            </div>

            {pixNotifications.length === 0 && (
              <div className="rounded-xl p-5 text-center" style={{ backgroundColor: '#f0edec' }}>
                <span className="material-symbols-outlined" style={{ color: '#7f7386', fontSize: 32 }}>notifications_off</span>
                <p style={{ fontSize: 14, color: '#4d4354', marginTop: 8 }}>Nenhuma notificação agendada</p>
              </div>
            )}

            {pixNotifications.map(n => (
              <div key={n.id} className="rounded-xl flex items-center gap-3 p-4" style={{ backgroundColor: '#ffffff', border: '1px solid #d0c2d7' }}>
                <div className="rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ width: 40, height: 40, backgroundColor: 'rgba(130,10,209,0.1)' }}>
                  <span className="material-symbols-outlined" style={{ color: '#820ad1', fontSize: 20, fontVariationSettings: '"FILL" 1' }}>payments</span>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#1c1b1b', margin: 0 }}>{n.senderName}</p>
                  <p style={{ fontSize: 13, color: '#036e00', fontWeight: 600, margin: '2px 0 0' }}>{formatCurrency(n.amount)}</p>
                  <p style={{ fontSize: 11, color: '#4d4354', margin: '2px 0 0' }}>Após {n.delaySeconds}s do login</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => togglePixNotif(n.id)}
                    className="rounded-full px-3 py-1 text-xs font-semibold active:scale-95"
                    style={{ backgroundColor: n.enabled ? 'rgba(3,110,0,0.1)' : 'rgba(127,115,134,0.1)', color: n.enabled ? '#036e00' : '#7f7386' }}>
                    {n.enabled ? 'Ativa' : 'Pausada'}
                  </button>
                  <button onClick={() => removePixNotif(n.id)} className="p-1 hover:opacity-70 active:scale-95">
                    <span className="material-symbols-outlined" style={{ color: '#ba1a1a', fontSize: 20 }}>delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
