import { ArrowLeft, Settings as SettingsIcon, AlertOctagon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './SharedHouse.module.css';

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <div className={styles.titleContainer}>
          <Button variant="ghost" size="icon" onClick={() => navigate('/house')}>
            <ArrowLeft size={24} />
          </Button>
          <SettingsIcon size={28} color="var(--color-text)" />
          <h1 className="text-2xl">House Settings</h1>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        <Card>
          <h3 className="mb-4">House Rules</h3>
          <textarea 
            className="w-full p-4 border-2 border-[var(--color-border)] rounded-[var(--radius-md)] bg-[var(--color-bg)]"
            rows={4}
            defaultValue={"1. No loud music after 11 PM.\n2. Wash dishes immediately.\n3. Barnaby gets fed at 8 AM."}
          ></textarea>
          <Button className="mt-4 w-full">Save Rules</Button>
        </Card>

        <Card>
          <h3 className="mb-4">Roles & Permissions</h3>
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
            <span>Thea (You)</span>
            <span className="font-bold">Owner</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
            <span>Alex</span>
            <span className="font-bold text-muted">Member</span>
          </div>
          <Button variant="outline" className="mt-4 w-full">Manage Roles</Button>
        </Card>

        <Card style={{borderColor: 'var(--color-pink)'}}>
          <h3 className="mb-2 text-[var(--color-pink)] flex items-center gap-2"><AlertOctagon size={20}/> Danger Zone</h3>
          <p className="text-sm text-muted mb-4">Irreversible actions.</p>
          <Button variant="outline" color="danger" className="w-full">Leave House</Button>
        </Card>
      </div>
    </div>
  );
}
