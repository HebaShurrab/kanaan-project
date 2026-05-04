import React from 'react';
import './BadgeIcon.css';

export default function BadgeIcon({ icon }) {
  return (
    <div className="badge-icon-wrapper">
      {icon}
    </div>
  );
}