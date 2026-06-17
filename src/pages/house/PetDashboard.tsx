import { ArrowLeft, Cat, Heart, Zap, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import ProgressBar from '../../components/ProgressBar';
import styles from './SharedHouse.module.css';

export default function PetDashboard() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Cat size={28} color="var(--color-pink)" />
          <h1 className="text-2xl">Pet Dashboard</h1>
        </div>
      </header>

      <div className={styles.petStage}>
        <div className={styles.petAvatar}>🐱</div>
        <div className={styles.petStatus}>
          <span className={styles.petStatBadge}>Lvl 4 Teen</span>
          <span className={styles.petStatBadge}>Happy 😊</span>
        </div>
      </div>

      <div className={styles.grid} style={{gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
        <Card>
          <h3 className="mb-4 flex items-center gap-2"><Heart size={18} color="var(--color-pink)"/> Happiness</h3>
          <ProgressBar progress={85} color="pink" size="md" showLabel />
          <p className="text-muted mt-2 text-sm">Barnaby loves when you complete daily quests!</p>
        </Card>
        <Card>
          <h3 className="mb-4 flex items-center gap-2"><Zap size={18} color="var(--color-orange)"/> Energy</h3>
          <ProgressBar progress={40} color="orange" size="md" showLabel />
          <p className="text-muted mt-2 text-sm">Feed Barnaby some coins to restore energy.</p>
        </Card>
        <Card>
          <h3 className="mb-4 flex items-center gap-2"><Sparkles size={18} color="var(--color-blue)"/> Evolution Progress</h3>
          <ProgressBar progress={60} color="blue" size="md" showLabel />
          <p className="text-muted mt-2 text-sm">40 XP until Adult stage.</p>
        </Card>
      </div>
    </div>
  );
}
