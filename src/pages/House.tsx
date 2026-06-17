import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Cat, 
  Coins, 
  Trophy, 
  Vote, 
  Receipt, 
  Eye, 
  Smile, 
  BarChart3, 
  Settings 
} from 'lucide-react';
import Card from '../components/Card';
import styles from './House.module.css';

const modules = [
  { id: 'pet', title: 'Pet Dashboard', icon: <Cat size={24}/>, color: 'pink', desc: 'Barnaby is waiting!' },
  { id: 'economy', title: 'House Economy', icon: <Coins size={24}/>, color: 'orange', desc: 'Spend your coins.' },
  { id: 'achievements', title: 'Achievements', icon: <Trophy size={24}/>, color: 'blue', desc: '14/100 unlocked' },
  { id: 'elections', title: 'Elections', icon: <Vote size={24}/>, color: 'text', desc: 'Vote for Best Cook' },
  { id: 'finance', title: 'Rent & Bills', icon: <Receipt size={24}/>, color: 'green', desc: 'All settled up.' },
  { id: 'oracle', title: 'House Oracle', icon: <Eye size={24}/>, color: 'text', desc: 'Anonymous complaints.' },
  { id: 'mood', title: 'Mood Center', icon: <Smile size={24}/>, color: 'orange', desc: 'Log today\'s vibe.' },
  { id: 'leaderboard', title: 'Leaderboards', icon: <BarChart3 size={24}/>, color: 'blue', desc: 'You are #2 this week.' },
  { id: 'settings', title: 'Settings', icon: <Settings size={24}/>, color: 'text', desc: 'Roles & Rules' },
];

export default function House() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Building2 className={styles.titleIcon} size={32} />
          <h1 className="text-3xl">House HQ</h1>
        </div>
      </header>

      <div className={styles.grid}>
        {modules.map(mod => (
          <Card 
            key={mod.id} 
            interactive 
            className={`${styles.moduleCard} ${styles[`color-${mod.color}`]}`}
            onClick={() => navigate(`/house/${mod.id}`)}
          >
            <div className={`${styles.iconWrapper} ${styles[`bg-${mod.color}`]}`}>
              {mod.icon}
            </div>
            <div className={styles.cardContent}>
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
