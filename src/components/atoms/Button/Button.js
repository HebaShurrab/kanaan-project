import React from 'react';
import './Button.css';

export default function Button({ children, href, variant = 'primary', icon: Icon }) {
  return (
    <a href={href} className={`hero-button ${variant}`}>
      {Icon && <Icon size={22} />}
      {children}
    </a>
  );
}