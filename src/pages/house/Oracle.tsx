import { useState } from 'react';
import { ArrowLeft, Eye, MessageSquare, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './SharedHouse.module.css';

export default function Oracle() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [rewrite, setRewrite] = useState('');

  const handleRewrite = () => {
    // Mock AI rewrite
    setRewrite("It appears some items in the fridge have been misplaced or consumed. Could we have a house meeting to establish clearer boundaries regarding shared and personal food items? Thank you! 🙏");
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Eye size={28} color="var(--color-text)" />
          <h1 className="text-2xl">House Oracle</h1>
        </div>
      </header>

      <Card className="mb-6">
        <h2 className="text-xl mb-2">Anonymous Complaints</h2>
        <p className="text-muted mb-4">Submit a concern anonymously. The Oracle (AI) will rewrite it to be diplomatic and constructive.</p>
        
        <div className="flex flex-col gap-4">
          <textarea 
            className="w-full p-4 border-2 border-[var(--color-border)] rounded-[var(--radius-md)] bg-[var(--color-bg)]"
            rows={3}
            placeholder="e.g. Stop eating my food without asking you monsters."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></textarea>
          
          <Button 
            variant="secondary" 
            color="pink" 
            leftIcon={<Sparkles size={16}/>}
            onClick={handleRewrite}
            disabled={!input}
          >
            Ask Oracle to Rewrite
          </Button>
        </div>
      </Card>

      {rewrite && (
        <Card variant="elevated" style={{borderColor: 'var(--color-pink)'}} className="animate-fade-in">
          <h3 className="mb-2 text-[var(--color-pink)] flex items-center gap-2">
            <Sparkles size={18}/> Oracle's Diplomatic Version
          </h3>
          <p className="italic mb-4 text-lg">"{rewrite}"</p>
          <div className="flex gap-4">
            <Button className="flex-1">Submit Anonymously</Button>
            <Button variant="outline" className="flex-1">Try Again</Button>
          </div>
        </Card>
      )}

      <h3 className="mb-4">Active Oracles</h3>
      <Card>
        <p className="italic">"Several members have reported confusion regarding bathroom cleaning schedules. Can we review the chore chart?"</p>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm">Acknowledge</Button>
          <Button variant="outline" size="sm"><MessageSquare size={14} className="mr-2"/> Discuss</Button>
        </div>
      </Card>
    </div>
  );
}
