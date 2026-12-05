import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { PizzaAndGrillSection } from './components/PizzaAndGrillSection';
import { DealsSection } from './components/DealsSection';
import { GallerySection } from './components/GallerySection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { FloatingOrderControls, type TrayItem } from './components/FloatingOrderControls';

export default function App() {
  const [tray, setTray] = useState<TrayItem[]>([]);

  const handleAddToTray = useCallback((name: string, price: number, category: string) => {
    const key = `${category}::${name}`;
    setTray((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, name, price, category, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setTray((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleClearTray = useCallback(() => {
    setTray([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0C0907] text-[#F5EDE0]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <MenuSection onAddToTray={handleAddToTray} />
          <PizzaAndGrillSection onAddToTray={handleAddToTray} />
          <DealsSection onAddToTray={handleAddToTray} />
          <GallerySection />
          <LocationAndFooter />
        </main>
        <FloatingOrderControls
          tray={tray}
          onUpdateQuantity={handleUpdateQuantity}
          onClearTray={handleClearTray}
        />
      </div>
    </MotionConfig>
  );
}
