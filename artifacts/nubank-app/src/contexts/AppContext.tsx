import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface User {
  id: string;
  username: string;
  password: string;
  isActive: boolean;
  isAdmin: boolean;
  displayName: string;
}

export interface PixNotificationConfig {
  id: string;
  senderName: string;
  amount: number;
  delaySeconds: number;
  enabled: boolean;
}

export interface Transaction {
  id: string;
  type: 'received' | 'sent' | 'debit' | 'payment';
  description: string;
  detail: string;
  amount: number;
  date: string;
}

export interface AppConfig {
  accountName: string;
  accountCPF: string;
  accountNumber: string;
  accountAgencia: string;
  balance: number;
  creditCardBalance: number;
  creditLimit: number;
}

interface AppContextType {
  currentUser: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  config: AppConfig;
  setConfig: (cfg: AppConfig) => void;
  users: User[];
  setUsers: (users: User[]) => void;
  pixNotifications: PixNotificationConfig[];
  setPixNotifications: (notifs: PixNotificationConfig[]) => void;
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  incomingPix: { senderName: string; amount: number } | null;
  clearIncomingPix: () => void;
  triggerIncomingPix: (senderName: string, amount: number) => void;
  notifPermission: NotificationPermission;
  requestNotifPermission: () => Promise<void>;
}

const DEFAULT_USERS: User[] = [
  { id: '1', username: 'zerojuizo@gmail.com', password: 'Je!#2021', isActive: true, isAdmin: true, displayName: 'Administrador' },
  { id: '2', username: 'usuario', password: '1234', isActive: true, isAdmin: false, displayName: 'Usuário' },
];

const DEFAULT_CONFIG: AppConfig = {
  accountName: 'Usuário',
  accountCPF: '000.000.000-00',
  accountNumber: '20939559-2',
  accountAgencia: '0001',
  balance: 125000,
  creditCardBalance: 124050,
  creditLimit: 600000,
};

const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'received', description: 'Transferência recebida', detail: 'Marina Silva Santos', amount: 250000, date: 'Ontem' },
  { id: 't2', type: 'debit', description: 'Compra no débito', detail: 'Supermercado Pão de Açúcar', amount: -14520, date: 'Ontem' },
  { id: 't3', type: 'sent', description: 'Transferência enviada', detail: 'Pix - Restaurante Central', amount: -5800, date: '24 de Mai' },
  { id: 't4', type: 'payment', description: 'Pagamento de boleto', detail: 'ENEL Distribuidora', amount: -21245, date: '24 de Mai' },
];

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch { return fallback; }
}

function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

const AppContext = createContext<AppContextType>(null!);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem('nu_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [users, setUsersState] = useState<User[]>(() => load('nu_users_v3', DEFAULT_USERS));
  const [config, setConfigState] = useState<AppConfig>(() => load('nu_config_v3', DEFAULT_CONFIG));
  const [pixNotifications, setPixNotificationsState] = useState<PixNotificationConfig[]>(
    () => load('nu_pix_notifs', [])
  );
  const [transactions, setTransactions] = useState<Transaction[]>(
    () => load('nu_transactions', DEFAULT_TRANSACTIONS)
  );
  const [incomingPix, setIncomingPix] = useState<{ senderName: string; amount: number } | null>(null);
  const [notifPermission, setNotifPermission] = useState<NotificationPermission>(
    'Notification' in window ? Notification.permission : 'denied'
  );

  const setUsers = useCallback((u: User[]) => {
    setUsersState(u);
    save('nu_users_v3', u);
  }, []);

  const setConfig = useCallback((c: AppConfig) => {
    setConfigState(c);
    save('nu_config_v3', c);
  }, []);

  const setPixNotifications = useCallback((n: PixNotificationConfig[]) => {
    setPixNotificationsState(n);
    save('nu_pix_notifs', n);
  }, []);

  const addTransaction = useCallback((t: Transaction) => {
    setTransactions(prev => {
      const next = [t, ...prev];
      save('nu_transactions', next);
      return next;
    });
  }, []);

  const requestNotifPermission = useCallback(async () => {
    if (!('Notification' in window)) return;
    const result = await Notification.requestPermission();
    setNotifPermission(result);
  }, []);

  const showNativeNotif = useCallback((title: string, body: string) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'SHOW_NOTIFICATION', title, body });
      } else {
        new Notification(title, { body, icon: '/icons/icon-192.png' });
      }
    } catch {}
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const user = users.find(u => u.username === username && u.password === password && u.isActive);
    if (user) {
      setCurrentUser(user);
      sessionStorage.setItem('nu_user', JSON.stringify(user));
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    sessionStorage.removeItem('nu_user');
  }, []);

  const triggerIncomingPix = useCallback((senderName: string, amount: number) => {
    setIncomingPix({ senderName, amount });
    const t: Transaction = {
      id: `pix_${Date.now()}`,
      type: 'received',
      description: 'Transferência recebida',
      detail: `Pix de ${senderName}`,
      amount,
      date: 'Agora',
    };
    addTransaction(t);
    setConfigState(prev => {
      const next = { ...prev, balance: prev.balance + amount };
      save('nu_config_v3', next);
      return next;
    });
    showNativeNotif('💸 Pix recebido!', `${senderName} enviou ${formatCurrency(amount)}`);
  }, [addTransaction, showNativeNotif]);

  const clearIncomingPix = useCallback(() => setIncomingPix(null), []);

  useEffect(() => {
    if (!currentUser || currentUser.isAdmin) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    pixNotifications.filter(n => n.enabled).forEach(n => {
      const t = setTimeout(() => {
        triggerIncomingPix(n.senderName, n.amount);
      }, n.delaySeconds * 1000);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, [currentUser, pixNotifications, triggerIncomingPix]);

  return (
    <AppContext.Provider value={{
      currentUser, login, logout,
      config, setConfig,
      users, setUsers,
      pixNotifications, setPixNotifications,
      transactions, addTransaction,
      incomingPix, clearIncomingPix, triggerIncomingPix,
      notifPermission, requestNotifPermission,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }

export function formatCurrency(cents: number): string {
  const abs = Math.abs(cents);
  const reais = Math.floor(abs / 100);
  const centavos = abs % 100;
  return `R$ ${reais.toLocaleString('pt-BR')},${centavos.toString().padStart(2, '0')}`;
}

export function genE2EId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id = 'E';
  for (let i = 0; i < 31; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
  return id;
}

export function genAccountNumber(): string {
  const n = Math.floor(Math.random() * 90000000) + 10000000;
  return `${n}-${Math.floor(Math.random() * 9) + 1}`;
}
