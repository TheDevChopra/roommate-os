import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Wand2, Share2, QrCode, Sparkles, Check, ChevronRight, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import styles from './Onboarding.module.css';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [houseName, setHouseName] = useState('');
  const [personality, setPersonality] = useState('');
  const [pet, setPet] = useState('');
  const [quests, setQuests] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const handleFinish = () => {
    navigate('/home');
  };

  // Trigger confetti on the final screen
  useEffect(() => {
    if (step === 6) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#B6F09C', '#FFB86C', '#FFD5E5']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#B6F09C', '#FFB86C', '#FFD5E5']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [step]);

  const toggleQuest = (q: string) => {
    if (quests.includes(q)) {
      setQuests(quests.filter(item => item !== q));
    } else {
      setQuests([...quests, q]);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.wizard}>
        {/* Progress Bar */}
        {step < 6 && (
          <div className={styles.progressContainer}>
            <ProgressBar progress={step} max={5} color="pink" size="sm" />
            <span className={styles.stepIndicator}>Step {step} of 5</span>
          </div>
        )}

        {/* Step 1: Create House */}
        {step === 1 && (
          <div className="animate-fade-in">
            <Wand2 size={48} color="var(--color-pink)" className={styles.iconBounce} />
            <h1 className={styles.title}>Let's create your House</h1>
            <p className={styles.subtitle}>Every great adventure starts with a name.</p>
            
            <div className={styles.inputGroup}>
              <label>House Name</label>
              <input 
                type="text" 
                placeholder="e.g. The Cozy Corner" 
                className={styles.input}
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
              />
            </div>

            <div className={styles.themeSelector}>
              <label>House Theme</label>
              <div className={styles.themeGrid}>
                <div className={`${styles.themeOption} ${styles.themePink}`}></div>
                <div className={`${styles.themeOption} ${styles.themeGreen}`}></div>
                <div className={`${styles.themeOption} ${styles.themeBlue}`}></div>
                <div className={`${styles.themeOption} ${styles.themeOrange}`}></div>
              </div>
            </div>

            <Button 
              variant="primary" 
              color="pink" 
              className={styles.fullBtn} 
              onClick={handleNext}
              disabled={!houseName}
              rightIcon={<ChevronRight size={20} />}
            >
              Continue
            </Button>
          </div>
        )}

        {/* Step 2: Invite Roommates */}
        {step === 2 && (
          <div className="animate-fade-in">
            <Share2 size={48} color="var(--color-blue)" className={styles.iconBounce} />
            <h1 className={styles.title}>Gather your party</h1>
            <p className={styles.subtitle}>Invite your roommates to join {houseName || 'the house'}.</p>
            
            <Card className={styles.inviteCard}>
              <div className={styles.qrPlaceholder}>
                <QrCode size={120} color="var(--color-text)" />
              </div>
              <p className="text-mono">roommate.os/invite/xc9-2ma</p>
              
              <div className={styles.inviteActions}>
                <Button variant="secondary" size="sm" leftIcon={<Share2 size={16} />}>Copy Link</Button>
                <Button variant="secondary" size="sm" color="green" leftIcon={<MessageCircle size={16} />}>WhatsApp</Button>
              </div>
            </Card>

            <Button variant="primary" color="blue" className={styles.fullBtn} onClick={handleNext}>
              I'll invite them later
            </Button>
          </div>
        )}

        {/* Step 3: Choose House Personality */}
        {step === 3 && (
          <div className="animate-fade-in">
            <Sparkles size={48} color="var(--color-orange)" className={styles.iconBounce} />
            <h1 className={styles.title}>Choose a Personality</h1>
            <p className={styles.subtitle}>This sets the tone for your house quests and vibes.</p>
            
            <div className={styles.gridCards}>
              {['Chaotic Good', 'Disciplined', 'Party House', 'Study House', 'Balanced'].map(p => (
                <Card 
                  key={p} 
                  interactive 
                  className={`${styles.selectCard} ${personality === p ? styles.selectedCard : ''}`}
                  onClick={() => setPersonality(p)}
                >
                  <h3>{p}</h3>
                  {personality === p && <Check size={20} color="var(--color-green)" />}
                </Card>
              ))}
            </div>

            <Button 
              variant="primary" 
              color="orange" 
              className={styles.fullBtn} 
              onClick={handleNext}
              disabled={!personality}
            >
              Continue
            </Button>
          </div>
        )}

        {/* Step 4: Select House Pet */}
        {step === 4 && (
          <div className="animate-fade-in">
            <h1 className={styles.title}>Adopt a House Pet</h1>
            <p className={styles.subtitle}>They will grow as you complete chores together!</p>
            
            <div className={styles.petGrid}>
              {[
                { name: 'Pixel Cat', emoji: '🐱' },
                { name: 'Chaos Dog', emoji: '🐶' },
                { name: 'Tiny Dragon', emoji: '🐉' },
                { name: 'Sleepy Panda', emoji: '🐼' }
              ].map(p => (
                <Card 
                  key={p.name} 
                  interactive 
                  className={`${styles.petCard} ${pet === p.name ? styles.selectedCard : ''}`}
                  onClick={() => setPet(p.name)}
                >
                  <div className={styles.petEmoji}>{p.emoji}</div>
                  <h4>{p.name}</h4>
                </Card>
              ))}
            </div>

            <Button 
              variant="primary" 
              color="green" 
              className={styles.fullBtn} 
              onClick={handleNext}
              disabled={!pet}
            >
              Adopt Pet
            </Button>
          </div>
        )}

        {/* Step 5: Choose First Quests */}
        {step === 5 && (
          <div className="animate-fade-in">
            <h1 className={styles.title}>Your First Quests</h1>
            <p className={styles.subtitle}>Select a few starting chores to get the XP rolling.</p>
            
            <div className={styles.questGrid}>
              {['Kitchen Cleanup', 'Trash Duty', 'Groceries', 'Laundry'].map(q => (
                <Card 
                  key={q} 
                  interactive 
                  className={`${styles.questCard} ${quests.includes(q) ? styles.selectedCard : ''}`}
                  onClick={() => toggleQuest(q)}
                >
                  <div className={`${styles.checkbox} ${quests.includes(q) ? styles.checked : ''}`}>
                    {quests.includes(q) && <Check size={16} color="var(--color-white)" />}
                  </div>
                  <span>{q}</span>
                </Card>
              ))}
            </div>

            <Button 
              variant="primary" 
              color="default" 
              className={styles.fullBtn} 
              onClick={handleNext}
            >
              Finish Setup
            </Button>
          </div>
        )}

        {/* Final Screen */}
        {step === 6 && (
          <div className={`${styles.finalScreen} animate-fade-in`}>
            <h1 className={styles.magicalTitle}>Your House Is Alive.</h1>
            
            <Card className={styles.finalCard} variant="elevated">
              <div className={styles.finalHeader}>
                <h2>{houseName || 'The Cozy Corner'}</h2>
                <div className={styles.badge}>Level 1</div>
              </div>
              
              <div className={styles.healthSection}>
                <div className={styles.flexBetween}>
                  <span>House Health</span>
                  <span className="text-mono">100%</span>
                </div>
                <ProgressBar progress={100} color="green" size="lg" />
              </div>

              <div className={styles.petReveal}>
                <div className={styles.bigPetEmoji}>
                  {pet === 'Pixel Cat' ? '🐱' : pet === 'Chaos Dog' ? '🐶' : pet === 'Tiny Dragon' ? '🐉' : pet === 'Sleepy Panda' ? '🐼' : '🐰'}
                </div>
                <p>Barnaby the {pet || 'Pet'} is ready!</p>
              </div>
            </Card>

            <Button variant="primary" size="lg" className={styles.enterBtn} onClick={handleFinish}>
              Enter House
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
