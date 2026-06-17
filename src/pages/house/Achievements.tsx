import { ArrowLeft, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import ProgressBar from '../../components/ProgressBar';
import styles from './SharedHouse.module.css';

const achievements = [
  { id: 1, title: 'Dish Destroyer', desc: 'Do the dishes 50 times.', icon: '🍽️', locked: false },
  { id: 2, title: 'Trash King', desc: 'Take out the trash 5 weeks in a row.', icon: '🗑️', locked: false },
  { id: 3, title: 'Bill Warrior', desc: 'Pay internet bill on time 3 months.', icon: '⚡', locked: false },
  { id: 4, title: 'Perfect Week', desc: 'House Health remains at 100% for 7 days.', icon: '👑', locked: true },
  { id: 5, title: 'Master Chef', desc: 'Cook 10 communal meals.', icon: '👨‍🍳', locked: true },
];

export default function Achievements() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Trophy size={28} color="var(--color-blue)" />
          <h1 className="text-2xl">Achievements</h1>
        </div>
      </header>

      <Card className="mb-4">
        <h3 className="mb-2">Total Progress</h3>
        <ProgressBar progress={14} max={100} showLabel color="blue" />
      </Card>

      <div className={styles.grid}>
        {achievements.map(a => (
          <Card key={a.id} className={`${styles.achieveCard} ${a.locked ? styles.locked : ''}`}>
            <div className={styles.achieveIcon}>{a.icon}</div>
            <div>
              <h3 className="text-lg">{a.title}</h3>
              <p className="text-muted text-sm">{a.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
