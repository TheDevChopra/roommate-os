import { useState } from 'react';
import { Search, Plus, AlertTriangle, Snowflake, User, Siren } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import styles from './Fridge.module.css';

interface FridgeItem {
  id: string;
  name: string;
  emoji: string;
  owner: string;
  isShared: boolean;
  status: 'good' | 'warning' | 'danger';
  shelf: number;
}

const mockItems: FridgeItem[] = [
  { id: '1', name: 'Almond Milk', emoji: '🥛', owner: 'Thea', isShared: false, status: 'warning', shelf: 1 },
  { id: '2', name: 'Eggs', emoji: '🥚', owner: 'Shared', isShared: true, status: 'good', shelf: 1 },
  { id: '3', name: 'Leftover Pizza', emoji: '🍕', owner: 'Alex', isShared: false, status: 'danger', shelf: 2 },
  { id: '4', name: 'Spinach', emoji: '🥬', owner: 'Shared', isShared: true, status: 'good', shelf: 2 },
  { id: '5', name: 'Butter', emoji: '🧈', owner: 'Shared', isShared: true, status: 'good', shelf: 3 },
  { id: '6', name: 'Spicy Sauce', emoji: '🌶️', owner: 'Sam', isShared: false, status: 'good', shelf: 3 },
];

export default function Fridge() {
  const [searchTerm, setSearchTerm] = useState('');
  const [crimeModalOpen, setCrimeModalOpen] = useState(false);

  const shelves = [1, 2, 3];

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Snowflake className={styles.titleIcon} size={32} />
          <h1 className="text-3xl">Fridge Tracker</h1>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" color="danger" size="icon" onClick={() => setCrimeModalOpen(true)}>
            <Siren size={20} />
          </Button>
          <Button variant="primary" color="blue" size="icon">
            <Plus size={20} />
          </Button>
        </div>
      </header>

      <div className={styles.searchBar}>
        <Search size={20} color="var(--color-text-muted)" />
        <input 
          type="text" 
          placeholder="Search for snacks..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className={styles.fridgeAppliance}>
        {shelves.map((shelf) => (
          <div key={shelf} className={styles.shelfRow}>
            <div className={styles.shelfItems}>
              {mockItems.filter(i => i.shelf === shelf).map(item => (
                <div key={item.id} className={`${styles.foodItem} ${styles[`status-${item.status}`]}`}>
                  <div className={styles.emojiWrapper}>{item.emoji}</div>
                  <div className={styles.tooltip}>
                    <strong>{item.name}</strong>
                    <span className={styles.ownerTag}>
                      <User size={12}/> {item.owner}
                    </span>
                    {item.status === 'warning' && <span className={styles.expiringText}>Expiring soon</span>}
                    {item.status === 'danger' && <span className={styles.expiredText}>Expired!</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.shelfBoard}></div>
          </div>
        ))}
      </div>

      <Modal isOpen={crimeModalOpen} onClose={() => setCrimeModalOpen(false)} title="🚨 Food Crime Report">
        <div className={styles.crimeContent}>
          <p className="text-muted mb-4">Someone consumed a shared item without replacing it, or worse, stole personal food!</p>
          
          <Card variant="outline" className={styles.crimeCard}>
            <div className={styles.crimeHeader}>
              <h3>Missing: Oat Milk 🥛</h3>
              <span className={styles.crimeDate}>Yesterday</span>
            </div>
            <div className={styles.suspects}>
              <h4>AI Suspect Analysis:</h4>
              <div className={styles.suspectRow}>
                <span>Raj (History of milk theft)</span>
                <span className="text-mono" style={{color: 'var(--color-orange)'}}>72% Probability</span>
              </div>
              <div className={styles.suspectRow}>
                <span>Alex (Was awake at 3 AM)</span>
                <span className="text-mono">25% Probability</span>
              </div>
              <div className={styles.suspectRow}>
                <span>Unknown Entity</span>
                <span className="text-mono">3% Probability</span>
              </div>
            </div>
            <Button variant="primary" color="danger" className={styles.fullBtn}>Interrogate Suspects</Button>
          </Card>
        </div>
      </Modal>
    </div>
  );
}
