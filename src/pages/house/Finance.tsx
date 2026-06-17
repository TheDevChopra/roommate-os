import { ArrowLeft, Receipt, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import AvatarGroup from '../../components/AvatarGroup';
import styles from './SharedHouse.module.css';

const bills = [
  { id: 1, name: 'Internet (June)', amount: 60, split: 4, myShare: 15, status: 'paid', to: 'Alex' },
  { id: 2, communal: true, name: 'Groceries (Milk, Eggs)', amount: 24, split: 4, myShare: 6, status: 'owed', to: 'Thea' },
];

export default function Finance() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <Receipt size={28} color="var(--color-green)" />
          <h1 className="text-2xl">Rent & Bills</h1>
        </div>
        <Button size="icon" color="green"><Plus size={20}/></Button>
      </header>

      <div className={`${styles.grid} ${styles.grid2} mb-4`}>
        <Card style={{backgroundColor: 'rgba(255, 184, 108, 0.2)', borderColor: 'var(--color-orange)'}}>
          <h3 className="text-sm text-[var(--color-text-muted)]">You Owe</h3>
          <p className="text-3xl font-bold font-mono text-[var(--color-orange)]">$6.00</p>
        </Card>
        <Card style={{backgroundColor: 'rgba(182, 240, 156, 0.2)', borderColor: 'var(--color-green)'}}>
          <h3 className="text-sm text-[var(--color-text-muted)]">You are Owed</h3>
          <p className="text-3xl font-bold font-mono text-[var(--color-green)]">$0.00</p>
        </Card>
      </div>

      <h3 className="mb-4">Pending Bills</h3>
      <div className="flex flex-col gap-4">
        {bills.map(b => (
          <Card key={b.id} className="flex justify-between items-center">
            <div>
              <h3 className="text-lg">{b.name}</h3>
              <p className="text-sm text-muted">Owe ${b.myShare} to {b.to}</p>
            </div>
            <Button 
              variant={b.status === 'paid' ? 'outline' : 'primary'} 
              color={b.status === 'paid' ? 'default' : 'green'}
            >
              {b.status === 'paid' ? 'Paid' : 'Settle Up'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
