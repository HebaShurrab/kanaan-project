import React from 'react';
import BadgeIcon from '../../atoms/BadgeIcon/BadgeIcon';
import './TrustCard.css';

export default function TrustCard({ icon, text }) {
  return (
    <div className="trust-card">
      <BadgeIcon icon={icon} />
      <span className="trust-card-text">{text}</span>
    </div>
  );
}