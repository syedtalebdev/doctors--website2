'use client';

import { useEffect, useState } from 'react';

const ROLES = [
  'Orthopedic Surgeon',
  'Joint Replacement Specialist',
  'Sports Medicine Expert',
  'Arthroscopy Surgeon',
  'Trauma Care Consultant',
];

const TYPING_MS = 70;
const DELETING_MS = 40;
const HOLD_MS = 1400;

export default function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [shown, setShown] = useState('');
  const [phase, setPhase] = useState<'typing' | 'holding' | 'deleting'>('typing');

  useEffect(() => {
    const role = ROLES[roleIndex];
    let timer: number;

    if (phase === 'typing') {
      if (shown.length < role.length) {
        timer = window.setTimeout(() => {
          setShown(role.slice(0, shown.length + 1));
        }, TYPING_MS);
      } else {
        timer = window.setTimeout(() => setPhase('holding'), 0);
      }
    } else if (phase === 'holding') {
      timer = window.setTimeout(() => setPhase('deleting'), HOLD_MS);
    } else if (phase === 'deleting') {
      if (shown.length > 0) {
        timer = window.setTimeout(() => {
          setShown(shown.slice(0, -1));
        }, DELETING_MS);
      } else {
        setPhase('typing');
        setRoleIndex((i) => (i + 1) % ROLES.length);
      }
    }

    return () => window.clearTimeout(timer);
  }, [shown, phase, roleIndex]);

  return (
    <span className="cursor-bar text-accent-light font-semibold">
      {shown || ' '}
    </span>
  );
}
