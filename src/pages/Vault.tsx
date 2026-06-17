import { useState } from 'react';
import { 
  Archive, Image as ImageIcon, Plus, Video, Mic, Calendar, 
  MessageCircle, Heart, Pin, Search, Filter 
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import AvatarGroup from '../components/AvatarGroup';
import styles from './Vault.module.css';

type ViewMode = 'timeline' | 'monthly' | 'yearly';

const mockMemories = [
  { 
    id: 1, title: 'Halloween Party 🎃', date: 'Oct 31, 2025', type: 'album', 
    color: 'orange', pinned: true, likes: 12, comments: 4, 
    tags: ['Party', 'Costumes'], participants: [{seed: 'Thea', name: 'Thea'}, {seed: 'Alex', name: 'Alex'}, {seed: 'Sam', name: 'Sam'}]
  },
  { 
    id: 2, title: 'The Great Roach Incident', date: 'Oct 15, 2025', type: 'text', 
    color: 'pink', pinned: false, likes: 5, comments: 18, 
    tags: ['Funny', 'Trauma'], participants: [{seed: 'Thea', name: 'Thea'}, {seed: 'Raj', name: 'Raj'}]
  },
  { 
    id: 3, title: 'Alex singing in shower', date: 'Sep 20, 2025', type: 'audio', 
    color: 'blue', pinned: false, likes: 24, comments: 2, 
    tags: ['Blackmail'], participants: [{seed: 'Alex', name: 'Alex'}, {seed: 'Sam', name: 'Sam'}]
  },
];

export default function Vault() {
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Archive className={styles.titleIcon} size={32} />
          <h1 className="text-3xl">Memory Vault</h1>
        </div>
        <Button variant="primary" color="pink" size="icon">
          <Plus size={20} />
        </Button>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchBar}>
          <Search size={18} color="var(--color-text-muted)" />
          <input type="text" placeholder="Search memories, tags..." />
        </div>
        <Button variant="secondary" size="icon"><Filter size={18} /></Button>
      </div>

      <div className={styles.viewTabs}>
        <button className={`${styles.viewBtn} ${viewMode === 'timeline' ? styles.activeView : ''}`} onClick={() => setViewMode('timeline')}>
          Timeline
        </button>
        <button className={`${styles.viewBtn} ${viewMode === 'monthly' ? styles.activeView : ''}`} onClick={() => setViewMode('monthly')}>
          Monthly
        </button>
        <button className={`${styles.viewBtn} ${viewMode === 'yearly' ? styles.activeView : ''}`} onClick={() => setViewMode('yearly')}>
          Yearly
        </button>
      </div>

      <div className={styles.polaroidSection}>
        <div className={styles.polaroidScroll}>
          <div className={styles.polaroid}>
            <div className={styles.photoPlaceholder}>
              <img src="https://images.unsplash.com/photo-1529156069898-49953eb1b5b6?auto=format&fit=crop&q=80&w=400" alt="Friends" />
              <div className={styles.pinBadge}><Pin size={16} color="var(--color-text)" fill="var(--color-pink)" /></div>
            </div>
            <p className={styles.caption}>Pancakes Sunday 🥞</p>
            <div className={styles.polaroidMeta}>
              <span><Heart size={14}/> 8</span>
              <span><MessageCircle size={14}/> 2</span>
            </div>
          </div>
          <div className={`${styles.polaroid} ${styles.tilted}`}>
            <div className={styles.photoPlaceholder}>
              <img src="https://images.unsplash.com/photo-1543809684-061805aa316b?auto=format&fit=crop&q=80&w=400" alt="Cat" />
            </div>
            <p className={styles.caption}>Barnaby asleep again</p>
            <div className={styles.polaroidMeta}>
              <span><Heart size={14}/> 15</span>
              <span><MessageCircle size={14}/> 0</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.timeline}>
        {mockMemories.map((memory) => (
          <div key={memory.id} className={styles.timelineItem}>
            <div className={styles.timelineDate}>
              <span>{memory.date.split(' ')[0]}</span>
              <strong>{memory.date.split(' ')[1].replace(',', '')}</strong>
            </div>
            <div className={styles.timelineLine}>
              <div className={`${styles.timelineDot} ${styles[`bg-${memory.color}`]}`}>
                {memory.type === 'album' && <ImageIcon size={14} color="var(--color-white)"/>}
                {memory.type === 'text' && <Archive size={14} color="var(--color-white)"/>}
                {memory.type === 'audio' && <Mic size={14} color="var(--color-white)"/>}
              </div>
            </div>
            <Card interactive className={`${styles.memoryCard} ${styles[`border-${memory.color}`]}`}>
              <div className={styles.cardHeader}>
                <h3>
                  {memory.pinned && <Pin size={16} fill="var(--color-orange)" color="var(--color-orange)" className={styles.inlineIcon} />}
                  {memory.title}
                </h3>
                <AvatarGroup avatars={memory.participants} size="sm" />
              </div>
              
              <div className={styles.tags}>
                {memory.tags.map(t => <span key={t} className={styles.tag}>#{t}</span>)}
              </div>

              <div className={styles.cardFooter}>
                <Button variant="ghost" size="sm" leftIcon={<Heart size={16}/>}>
                  {memory.likes}
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<MessageCircle size={16}/>}>
                  {memory.comments} Comments
                </Button>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
