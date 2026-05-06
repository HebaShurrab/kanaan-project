// import React from 'react';
// import './Button.css';

// export default function Button({ children, href, variant = 'primary', icon: Icon }) {
//   return (
//     <a href={href} className={`hero-button ${variant}`}>
//       {Icon && <Icon size={22} />}
//       {children}
//     </a>
//   );
// }
import React from 'react';
import './Button.css';

export default function Button({ children, href, onClick, variant = 'primary', icon: Icon, className = "" }) {
  const Component = href ? 'a' : 'button';
  
  return (
    <Component 
      href={href} 
      onClick={onClick}
      className={`btn-atom ${variant} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </Component>
  );
}