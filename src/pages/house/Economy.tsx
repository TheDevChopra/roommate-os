import { ArrowLeft, Coins, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './SharedHouse.module.css';

const shopItems = [
  { id: 1, name: 'Skip Chore Token', desc: 'Get out of jail free card.', cost: 500, icon: '🎫' },
  { id: 2, name: 'Movie Vote Boost', desc: 'Your vote counts 2x for next movie night.', cost: 200, icon: '🍿' },
  { id: 3, name: 'Premium Cat Food', desc: 'Max out Barnaby\'s energy instantly.', cost: 150, icon: '🐟' },
  { id: 4, name: 'Neon House Theme', desc: 'Unlock a new global CSS theme.', cost: 2000, icon: '✨' },
];

export default function Economy() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Coins size={28} color="var(--color-orange)" />
          <h1 className="text-2xl">House Economy</h1>
        </div>
        <div className="font-bold text-xl flex items-center gap-2 text-[var(--color-orange)]">
          <Coins size={20}/> 1,250
        </div>
      </header>

      <Card className="mb-4" variant="elevated">
        <h2 className="text-xl mb-2 flex items-center gap-2"><ShoppingBag size={20}/> The House Shop</h2>
        <p className="text-muted">Spend your hard-earned coins on privileges and cosmetics.</p>
      </Card>

      <div className={`${styles.grid} ${styles.grid2}`}>
        {shopItems.map(item => (
          <Card key={item.id} className={styles.shopItem}>
            <div className="text-4xl mb-2">{item.icon}</div>
            <h3 className="text-lg">{item.name}</h3>
            <p className="text-muted text-sm">{item.desc}</p>
            <div className={styles.shopItemFooter}>
              <span className={styles.cost}><Coins size={14}/> {item.cost}</span>
              <Button size="sm" variant="secondary" color="orange">Buy</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
