import { ArrowLeft, BarChart3, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import AvatarGroup from '../../components/AvatarGroup';
import styles from './SharedHouse.module.css';

const leaderboard = [
  { rank: 1, name: 'Thea', xp: 4500, title: 'House Hero' },
  { rank: 2, name: 'Alex', xp: 3200, title: 'Dish Destroyer' },
  { rank: 3, name: 'Sam', xp: 2800, title: 'Slacker' },
  { rank: 4, name: 'Raj', xp: 1500, title: 'Couch Potato' },
];

export default function Leaderboard() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <BarChart3 size={28} color="var(--color-blue)" />
          <h1 className="text-2xl">Leaderboard</h1>
        </div>
      </header>

      <div className="flex gap-2 mb-6">
        <Button className="flex-1">Weekly</Button>
        <Button variant="outline" className="flex-1">Monthly</Button>
        <Button variant="outline" className="flex-1">All-Time</Button>
      </div>

      <div className="flex flex-col gap-4">
        {leaderboard.map(u => (
          <Card key={u.rank} className="flex items-center gap-4">
            <div className="text-2xl font-bold font-mono w-8 text-center text-[var(--color-text-muted)]">
              {u.rank === 1 ? <Crown size={28} color="gold" className="mx-auto" /> : `#${u.rank}`}
            </div>
            <AvatarGroup avatars={[{seed: u.name, name: u.name}]} limit={1} size="md" />
            <div className="flex-1">
              <h3 className="text-lg m-0 flex items-center gap-2">
                {u.name}
                <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded-full text-muted font-normal">{u.title}</span>
              </h3>
            </div>
            <div className="text-right">
              <span className="font-bold text-[var(--color-green)]">{u.xp}</span>
              <span className="text-xs text-muted block">XP</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
