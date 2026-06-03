import { useEffect } from 'react';

interface SplashProps {
  onDone: () => void;
}

export default function Splash({ onDone }: SplashProps) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <main
      className="fixed inset-0 w-full h-full flex items-center justify-center z-[100] cursor-pointer"
      style={{ backgroundColor: '#820ad1' }}
      onClick={onDone}
    >
      <div className="animate-pulse-subtle flex items-center justify-center -mt-12">
        <img
          alt="Nubank"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdeGAt7m4tTpcCASnNdky9uigrHsmL0rp_97xuM135P4iytVeQfwrOAaa1_UcMFuvexwKcxxfYZRLooQg7arOZIMbmJgcOxt0HUMYCyoM-UhzvyDlKgLZ91uAVYIYTMCzWQoHqAqpKoMqExDdQ8KrTZGr9UWoEqV_7NCp1YrbvujEsREcgVdylUZB8Rh6xMwIzSSyltu24OqGxSTRl6Tt70EqCCw-xTXI2KU_-9CemIhZm-6zUir2ASFA_wMw0ZIFjYFuQwO_w0IU"
          style={{ width: 128, height: 128, objectFit: 'contain' }}
          onError={e => {
            const img = e.currentTarget;
            img.style.display = 'none';
            const fallback = img.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = 'flex';
          }}
        />
        <div style={{ display: 'none', alignItems: 'center', justifyContent: 'center', width: 128, height: 128 }}>
          <span style={{ fontSize: 64, fontWeight: 800, color: '#ffffff', fontFamily: 'Hanken Grotesk, sans-serif' }}>Nu</span>
        </div>
      </div>
    </main>
  );
}
