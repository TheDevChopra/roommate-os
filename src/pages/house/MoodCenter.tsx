import { ArrowLeft, Smile, Frown, Meh, Angry, Laugh } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './SharedHouse.module.css';

export default function MoodCenter() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Smile size={28} color="var(--color-orange)" />
          <h1 className="text-2xl">Mood Center</h1>
        </div>
      </header>

      <Card className="mb-6 text-center">
        <h2 className="text-xl mb-4">How are you feeling today?</h2>
        <div className="flex justify-center gap-4 flex-wrap mb-4">
          <Button variant="outline" size="icon" className="w-16 h-16 text-3xl"><Angry size={32}/></Button>
          <Button variant="outline" size="icon" className="w-16 h-16 text-3xl"><Frown size={32}/></Button>
          <Button variant="outline" size="icon" className="w-16 h-16 text-3xl"><Meh size={32}/></Button>
          <Button variant="outline" size="icon" className="w-16 h-16 text-3xl"><Smile size={32}/></Button>
          <Button variant="outline" size="icon" className="w-16 h-16 text-3xl"><Laugh size={32}/></Button>
        </div>
        <Button variant="primary" className="w-full max-w-xs">Log Mood</Button>
      </Card>

      <h3 className="mb-4">AI House Summary (Weekly)</h3>
      <div className={styles.grid}>
        <Card>
          <h4 className="text-sm text-muted mb-1">Most Positive Day</h4>
          <p className="text-lg font-bold">Friday</p>
          <p className="text-sm mt-2 text-muted">Everyone logged "Happy" after the kitchen was finally cleaned.</p>
        </Card>
        <Card>
          <h4 className="text-sm text-muted mb-1">Most Stressful Day</h4>
          <p className="text-lg font-bold">Monday</p>
          <p className="text-sm mt-2 text-muted">Trash day missed. General frustration reported.</p>
        </Card>
      </div>
    </div>
  );
}
