import { ArrowLeft, Vote, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import AvatarGroup from '../../components/AvatarGroup';
import { useGameEngine } from '../../hooks/useGameEngine';
import styles from './SharedHouse.module.css';

export default function Elections() {
  const navigate = useNavigate();
  const { triggerConfetti } = useGameEngine();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Vote size={28} color="var(--color-text)" />
          <h1 className="text-2xl">House Elections</h1>
        </div>
      </header>

      <Card variant="elevated" className="mb-4 text-center">
        <Award size={48} color="var(--color-orange)" className="mx-auto mb-4" />
        <h2 className="text-2xl mb-2">Previous Winner</h2>
        <p className="mb-4">Thea won "Cleanest Roommate" for May.</p>
        <Button onClick={() => triggerConfetti('explosion')}>View Ceremony</Button>
      </Card>

      <h3 className="mb-4">Active Polls</h3>
      <div className={styles.grid}>
        <Card>
          <h3 className="mb-2 text-lg">Best Cook of June</h3>
          <p className="text-muted text-sm mb-4">Who made the best communal meals?</p>
          <div className="flex flex-col gap-2">
            <Button variant="outline" className="justify-start">Vote for Sam</Button>
            <Button variant="outline" className="justify-start">Vote for Alex</Button>
            <Button variant="outline" className="justify-start">Vote for Raj</Button>
          </div>
        </Card>
        
        <Card>
          <h3 className="mb-2 text-lg">Most Chaotic</h3>
          <p className="text-muted text-sm mb-4">The title no one wants.</p>
          <div className="flex flex-col gap-2">
            <Button variant="outline" className="justify-start">Vote for Thea</Button>
            <Button variant="outline" className="justify-start">Vote for Dev</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
