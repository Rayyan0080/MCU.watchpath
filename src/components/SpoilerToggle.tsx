import React from 'react';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useStore } from '@/hooks/useStore';
import type { SpoilerLevel } from '@/types';

export const SpoilerToggle: React.FC = () => {
  const { spoilerLevel, setSpoilerLevel } = useStore();

  const levels: { level: SpoilerLevel; icon: React.ReactNode; label: string }[] = [
    { level: 'NONE', icon: <ShieldCheck size={16} />, label: 'No Spoilers' },
    { level: 'LIGHT', icon: <Shield size={16} />, label: 'Light Spoilers' },
    { level: 'FULL', icon: <ShieldAlert size={16} />, label: 'Full Spoilers' }
  ];

  return (
    <div className="tabs" style={{ display: 'inline-flex' }}>
      {levels.map(({ level, icon, label }) => (
        <button
          key={level}
          className={`tab ${spoilerLevel === level ? 'active' : ''}`}
          onClick={() => setSpoilerLevel(level)}
          title={label}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {icon}
            <span style={{ fontSize: '12px' }}>{label}</span>
          </div>
        </button>
      ))}
    </div>
  );
};
