import '../styles/Logo.css';

const Logo = ({ variant = 'full', className = '' }) => {
  if (variant === 'icon') {
    return (
      <div className={`logo-icon ${className}`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="logo-svg">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#00d9ff', stopOpacity:1}} />
              <stop offset="50%" style={{stopColor:'#0066ff', stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#7c3aed', stopOpacity:1}} />
            </linearGradient>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#ff6b35', stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#ff3366', stopOpacity:1}} />
            </linearGradient>
          </defs>
          
          <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" opacity="0.15"/>
          
          <path d="M 30 30 L 50 50 L 30 70" 
                stroke="url(#logoGradient)" 
                strokeWidth="6" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                fill="none"/>
          
          <path d="M 70 30 L 50 50 L 70 70" 
                stroke="url(#accentGradient)" 
                strokeWidth="6" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                fill="none"/>
          
          <circle cx="50" cy="50" r="6" fill="url(#logoGradient)"/>
          
          <circle cx="50" cy="30" r="3" fill="url(#accentGradient)"/>
          <circle cx="50" cy="70" r="3" fill="url(#accentGradient)"/>
        </svg>
      </div>
    );
  }

  return (
    <div className={`logo-full ${className}`}>
      <img src="/logo.svg" alt="Interview Prep Quest" className="logo-image" />
    </div>
  );
};

export default Logo;
