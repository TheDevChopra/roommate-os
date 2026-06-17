import { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  AlertTriangle, 
  Check, 
  TrendingUp, 
  CheckCircle2, 
  Smile, 
  DollarSign, 
  Zap,
  Clock
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import styles from './Home.module.css';

export default function Home() {
  const [crisisResolved, setCrisisResolved] = useState(false);
  const [questCompleted, setQuestCompleted] = useState(false);

  const handleResolveCrisis = () => {
    setCrisisResolved(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#B6F09C', '#FFB86C']
    });
  };

  const handleCompleteQuest = () => {
    setQuestCompleted(true);
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#A9D6FF', '#FFD5E5']
    });
  };

  return (
    <div className={`${styles.dashboardContainer} animate-fade-in`}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <h1 className="text-3xl">Flat 4B 🏠</h1>
          <p className="text-muted">House Level 12 • 450 XP to Next Level</p>
        </div>
        <div className={styles.healthWidget}>
          <span className={styles.healthLabel}>House Health</span>
          <div className={styles.healthRing}>
            <svg viewBox="0 0 36 36" className={styles.circularChart}>
              <path className={styles.circleBg}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className={styles.circle}
                strokeDasharray="82, 100"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="22.5" className={styles.percentage}>82%</text>
            </svg>
          </div>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          {/* Current Crisis */}
          {!crisisResolved ? (
            <Card className={styles.crisisCard}>
              <div className={styles.crisisHeader}>
                <div className={styles.crisisBadge}>
                  <AlertTriangle size={16} /> CURRENT CRISIS
                </div>
                <span className={styles.crisisTime}><Clock size={14} /> 2 Days Overdue</span>
              </div>
              <h2 className={styles.crisisTitle}>Trash mountain is forming in the kitchen!</h2>
              <Button 
                variant="primary" 
                color="orange" 
                className={styles.bounceCTA}
                onClick={handleResolveCrisis}
              >
                Resolve Now (+200 XP)
              </Button>
            </Card>
          ) : (
            <Card className={`${styles.crisisCard} ${styles.crisisResolvedCard}`}>
              <CheckCircle2 size={48} color="var(--color-green)" className={styles.successIcon} />
              <h2>Crisis Averted!</h2>
              <p>You earned +200 XP for the house.</p>
            </Card>
          )}

          {/* Daily Quest */}
          <Card className={styles.dailyQuestCard} interactive>
             <div className={styles.questHeader}>
               <h3>Daily Quest</h3>
               <span className={styles.xpBadge}><Zap size={14}/> +100 XP</span>
             </div>
             <div className={styles.questBody}>
               <div className={styles.questInfo}>
                 <h4 className={questCompleted ? styles.strike : ''}>Clean Kitchen Before 8 PM</h4>
                 <p>Wipe counters and load the dishwasher.</p>
               </div>
               <div 
                 className={`${styles.checkbox} ${questCompleted ? styles.checked : ''}`}
                 onClick={handleCompleteQuest}
               >
                 {questCompleted && <Check size={20} color="var(--color-white)" />}
               </div>
             </div>
          </Card>

          {/* Activity Feed */}
          <Card className={styles.feedCard}>
            <h3 className={styles.feedTitle}>Recent Activity</h3>
            <div className={styles.feedList}>
              <div className={styles.feedItem}>
                <div className={styles.feedAvatar}>👨🏽</div>
                <div className={styles.feedContent}>
                  <p><strong>Raj</strong> completed Bathroom Cleanup</p>
                  <span className={styles.feedReward}>+50 XP</span>
                </div>
              </div>
              <div className={styles.feedItem}>
                <div className={styles.feedAvatar}>👨🏻‍🦱</div>
                <div className={styles.feedContent}>
                  <p><strong>Dev</strong> paid Internet Bill</p>
                  <span className={styles.feedReward}>+25 XP</span>
                </div>
              </div>
              <div className={styles.feedItem}>
                <div className={styles.feedAvatar}>👱🏼‍♂️</div>
                <div className={styles.feedContent}>
                  <p><strong>Aman</strong> consumed shared milk</p>
                  <span className={styles.feedNeutral}>-1 Milk</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className={styles.sideCol}>
          {/* House Pet Widget */}
          <Card className={styles.petWidget}>
            <div className={styles.petHeader}>
              <h3>Pixel Cat</h3>
              <span className={styles.streakBadge}>🔥 5 Day Streak</span>
            </div>
            <div className={styles.petStage}>
              <div className={styles.pixelPet}>🐱</div>
            </div>
            <div className={styles.petStats}>
              <div className={styles.statRow}>
                <span>Current Mood</span>
                <strong>Happy 😊</strong>
              </div>
              <div className={styles.statRow}>
                <span>Level Progress</span>
                <span className="text-mono">78%</span>
              </div>
              <ProgressBar progress={78} color="pink" size="md" />
            </div>
            <Button variant="secondary" size="sm" className={styles.fullBtn}>Pet the Cat</Button>
          </Card>

          {/* House Statistics Grid */}
          <div className={styles.statsGrid}>
            <Card className={styles.statBox}>
              <TrendingUp size={24} color="var(--color-orange)" />
              <h4>Weekly XP</h4>
              <p>+1,250</p>
            </Card>
            <Card className={styles.statBox}>
              <CheckCircle2 size={24} color="var(--color-green)" />
              <h4>Quests</h4>
              <p>24 Done</p>
            </Card>
            <Card className={styles.statBox}>
              <Smile size={24} color="var(--color-blue)" />
              <h4>House Mood</h4>
              <p>Great</p>
            </Card>
            <Card className={styles.statBox}>
              <DollarSign size={24} color="var(--color-pink)" />
              <h4>Finances</h4>
              <p>Healthy</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
