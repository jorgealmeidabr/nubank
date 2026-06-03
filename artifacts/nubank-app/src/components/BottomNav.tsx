type NavTab = 'home' | 'planejamento' | 'shopping' | 'novidades';

interface BottomNavProps {
  active: NavTab;
  onNavigate: (tab: NavTab) => void;
  notifCount?: number;
}

export default function BottomNav({ active, onNavigate, notifCount = 0 }: BottomNavProps) {
  const items: { id: NavTab; icon: string; label: string }[] = [
    { id: 'home', icon: 'home', label: 'Início' },
    { id: 'planejamento', icon: 'account_balance_wallet', label: 'Planejamento' },
    { id: 'shopping', icon: 'shopping_bag', label: 'Shopping' },
    { id: 'novidades', icon: 'notifications', label: 'Novidades' },
  ];

  return (
    <nav
      className="fixed bottom-0 w-full z-50 flex justify-around items-center rounded-t-xl border-t shadow-lg"
      style={{ backgroundColor: '#fcf9f8', borderColor: '#d0c2d7', paddingTop: 8, paddingBottom: 8 }}
    >
      {items.map(item => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="flex flex-col items-center justify-center p-2 rounded-lg transition-all relative"
            style={{
              color: isActive ? '#6200a0' : '#4d4354',
              transform: isActive ? 'scale(1.1)' : 'scale(1)',
            }}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: '"FILL" 1, "wght" 400' } : {}}
            >
              {item.icon}
            </span>
            <span style={{ fontSize: 12, lineHeight: '14px', fontWeight: isActive ? 700 : 500, marginTop: 4 }}>
              {item.label}
            </span>
            {item.id === 'novidades' && notifCount > 0 && (
              <span
                className="absolute rounded-full"
                style={{ top: 8, right: 12, width: 8, height: 8, backgroundColor: '#6200a0' }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
