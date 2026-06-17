import { useState } from 'react';
import { 
  Scroll, Plus, Check, Zap, Sparkles, Coins, 
  Clock, Skull, Flame, Target, User, Filter 
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyState';
import { useGameEngine } from '../hooks/useGameEngine';
import styles from './Quests.module.css';

type QuestType = 'daily' | 'weekly' | 'house' | 'boss';

interface Quest {
  id: string;
  title: string;
  desc: string;
  xp: number;
  coins: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Boss';
  timeLeft: string;
  assignee: string;
  category: string;
  status: 'available' | 'progress' | 'completed';
  progress?: { current: number; max: number };
}

const mockQuests: Record<QuestType, Quest[]> = {
  daily: [
    { id: 'd1', title: 'Wipe Kitchen Counters', desc: 'Use the multi-surface spray.', xp: 50, coins: 10, difficulty: 'Easy', timeLeft: '8 hrs', assignee: 'Thea', category: 'Kitchen', status: 'available' },
    { id: 'd2', title: 'Take out Trash', desc: 'Main bin and recycling.', xp: 75, coins: 15, difficulty: 'Medium', timeLeft: '4 hrs', assignee: 'Alex', category: 'Community', status: 'progress', progress: { current: 1, max: 2 } },
  ],
  weekly: [
    { id: 'w1', title: 'Vacuum Entire Flat', desc: 'Include under the sofa.', xp: 200, coins: 50, difficulty: 'Hard', timeLeft: '3 days', assignee: 'Sam', category: 'Community', status: 'available' },
  ],
  house: [
    { id: 'h1', title: 'Pay Electricity Bill', desc: 'Split on Splitwise.', xp: 500, coins: 100, difficulty: 'Medium', timeLeft: '5 days', assignee: 'Thea', category: 'Bills', status: 'available' },
  ],
  boss: [
    { id: 'b1', title: 'DEEP CLEAN FRIDGE', desc: 'Throw out expired items, wipe all shelves.', xp: 1000, coins: 300, difficulty: 'Boss', timeLeft: '12 hrs', assignee: 'Unassigned', category: 'Kitchen', status: 'available' },
  ]
};

export default function Quests() {
  const [activeTab, setActiveTab] = useState<QuestType>('daily');
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const { awardXP, awardCoins } = useGameEngine();

  const handleCompleteQuest = (q: Quest) => {
    if (completedQuests.includes(q.id)) return;
    
    setCompletedQuests([...completedQuests, q.id]);
    awardXP(q.xp);
    if (q.coins > 0) setTimeout(() => awardCoins(q.coins), 500); // Sequence animations
  };

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case 'Easy': return 'var(--color-green)';
      case 'Medium': return 'var(--color-orange)';
      case 'Hard': return 'var(--color-pink)';
      case 'Boss': return 'var(--color-text)';
      default: return 'var(--color-text-muted)';
    }
  };

  const currentList = mockQuests[activeTab];

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Scroll size={32} className={styles.titleIcon} />
          <h1 className="text-3xl">Quest Board</h1>
        </div>
        <Button variant="primary" color="pink" size="sm" leftIcon={<Plus size={16}/>}>
          Create Quest
        </Button>
      </header>

      <div className={styles.tabsWrapper}>
        <div className={styles.tabs}>
          <button className={`${styles.tab} ${activeTab === 'daily' ? styles.activeTab : ''}`} onClick={() => setActiveTab('daily')}>Daily</button>
          <button className={`${styles.tab} ${activeTab === 'weekly' ? styles.activeTab : ''}`} onClick={() => setActiveTab('weekly')}>Weekly</button>
          <button className={`${styles.tab} ${activeTab === 'house' ? styles.activeTab : ''}`} onClick={() => setActiveTab('house')}>House Tasks</button>
          <button className={`${styles.tab} ${activeTab === 'boss' ? styles.activeBossTab : ''}`} onClick={() => setActiveTab('boss')}>
            <Skull size={16} /> Boss Battles
          </button>
        </div>
        <Button variant="secondary" size="icon"><Filter size={18}/></Button>
      </div>

      <div className={styles.questList}>
        {currentList.length === 0 ? (
          <EmptyState icon={<Target size={48} />} title="No Active Quests" description="You have completed all quests in this category!" />
        ) : (
          currentList.map(q => {
            const isDone = completedQuests.includes(q.id);
            return (
              <Card 
                key={q.id} 
                className={`${styles.questCard} ${isDone ? styles.completedCard : ''} ${q.difficulty === 'Boss' ? styles.bossCard : ''}`}
                interactive={!isDone}
                onClick={() => !isDone && handleCompleteQuest(q)}
              >
                <div className={styles.questMain}>
                  <div className={`${styles.checkbox} ${isDone ? styles.checked : ''}`}>
                    {isDone && <Check size={18} color="var(--color-white)" />}
                  </div>
                  <div className={styles.questDetails}>
                    <div className={styles.metaRow}>
                      <span className={styles.categoryBadge}>{q.category}</span>
                      <span className={styles.diffBadge} style={{color: getDifficultyColor(q.difficulty)}}>
                        <Flame size={12}/> {q.difficulty}
                      </span>
                    </div>
                    <h3 className={isDone ? styles.strike : ''}>{q.title}</h3>
                    <p className={styles.desc}>{q.desc}</p>
                    {q.progress && !isDone && (
                      <ProgressBar progress={q.progress.current} max={q.progress.max} size="sm" showLabel />
                    )}
                  </div>
                </div>

                <div className={styles.questFooter}>
                  <div className={styles.assignee}>
                    <User size={14}/> {q.assignee}
                  </div>
                  <div className={styles.timeLabel}>
                    <Clock size={14}/> {q.timeLeft}
                  </div>
                  <div className={styles.rewards}>
                    <div className={styles.rewardXp}><Sparkles size={14}/> {q.xp}</div>
                    {q.coins > 0 && <div className={styles.rewardCoin}><Coins size={14}/> {q.coins}</div>}
                  </div>
                </div>
              </Card>
            )
          })
        )}
      </div>
    </div>
  );
}
