import { useState, useEffect } from 'react';
import { AppProvider, useApp, genAccountNumber } from './contexts/AppContext';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Conta from './pages/Conta';
import CartaoCredito from './pages/CartaoCredito';
import AreaPix from './pages/AreaPix';
import DigitarChave from './pages/DigitarChave';
import TransferirPix from './pages/TransferirPix';
import RevisarPix from './pages/RevisarPix';
import ComprovantePix from './pages/ComprovantePix';
import Admin from './pages/Admin';
import PixNotification from './components/PixNotification';

export type Screen =
  | 'splash'
  | 'login'
  | 'home'
  | 'conta'
  | 'cartao'
  | 'pix'
  | 'chave'
  | 'transferir'
  | 'revisar'
  | 'comprovante'
  | 'admin';

export interface PixTransferData {
  amount: number;
  recipientName: string;
  recipientKey: string;
  recipientCPF: string;
  recipientBank: string;
  recipientAgencia: string;
  recipientAccount: string;
  e2eId: string;
}

const EMPTY_PIX: PixTransferData = {
  amount: 0,
  recipientName: '',
  recipientKey: '',
  recipientCPF: '',
  recipientBank: 'Nubank',
  recipientAgencia: '0001',
  recipientAccount: '',
  e2eId: '',
};

function AppInner() {
  const { currentUser } = useApp();
  const [screen, setScreen] = useState<Screen>('splash');
  const [pixData, setPixData] = useState<PixTransferData>(EMPTY_PIX);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.isAdmin) {
        setScreen('admin');
      } else {
        setScreen('splash');
        const t = setTimeout(() => setScreen('home'), 2200);
        return () => clearTimeout(t);
      }
    } else {
      setScreen('login');
    }
    return undefined;
  }, [currentUser]);

  const navigate = (s: Screen) => setScreen(s);

  return (
    <div className="min-h-screen relative">
      <PixNotification />

      {screen === 'splash' && !currentUser && <Splash onDone={() => setScreen('login')} />}
      {screen === 'splash' && currentUser && <Splash onDone={() => setScreen('home')} />}
      {screen === 'login' && <Login />}
      {screen === 'home' && <Home navigate={navigate} />}
      {screen === 'conta' && <Conta navigate={navigate} />}
      {screen === 'cartao' && <CartaoCredito navigate={navigate} />}
      {screen === 'pix' && <AreaPix navigate={navigate} />}
      {screen === 'chave' && (
        <DigitarChave
          navigate={navigate}
          onSetRecipient={(name, key, cpf, bank, agencia) =>
            setPixData(p => ({
              ...p,
              recipientName: name,
              recipientKey: key,
              recipientCPF: cpf,
              recipientBank: bank,
              recipientAgencia: agencia || '0001',
              recipientAccount: genAccountNumber(),
            }))
          }
        />
      )}
      {screen === 'transferir' && (
        <TransferirPix
          navigate={navigate}
          recipientName={pixData.recipientName}
          onSetAmount={(a, e2e) => setPixData(p => ({ ...p, amount: a, e2eId: e2e }))}
        />
      )}
      {screen === 'revisar' && (
        <RevisarPix navigate={navigate} pixData={pixData} />
      )}
      {screen === 'comprovante' && (
        <ComprovantePix navigate={navigate} pixData={pixData} />
      )}
      {screen === 'admin' && <Admin onBack={() => setScreen('login')} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
