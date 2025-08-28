import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8 w-8", showText = true, textClassName = "text-legal-600 font-semibold" }) => {
  return (
    <div className="flex items-center space-x-2">
      <div className={`${className} relative`}>
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Background circle with gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <linearGradient id="documentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          
          {/* Main circle background */}
          <circle 
            cx="20" 
            cy="20" 
            r="18" 
            fill="url(#logoGradient)"
            className="drop-shadow-sm"
          />
          
          {/* Document icon */}
          <rect 
            x="10" 
            y="8" 
            width="12" 
            height="16" 
            rx="1.5" 
            fill="url(#documentGradient)"
            stroke="#CBD5E1"
            strokeWidth="0.5"
          />
          
          {/* Document lines */}
          <rect x="12" y="12" width="8" height="0.8" rx="0.4" fill="#64748B" opacity="0.6" />
          <rect x="12" y="14.5" width="6" height="0.8" rx="0.4" fill="#64748B" opacity="0.6" />
          <rect x="12" y="17" width="7" height="0.8" rx="0.4" fill="#64748B" opacity="0.6" />
          <rect x="12" y="19.5" width="5" height="0.8" rx="0.4" fill="#64748B" opacity="0.6" />
          
          {/* AI/Search spark elements */}
          <circle cx="26" cy="12" r="1.5" fill="#FCD34D" className="animate-pulse" />
          <circle cx="29" cy="16" r="1" fill="#F59E0B" className="animate-pulse" style={{animationDelay: '0.5s'}} />
          <circle cx="27" cy="20" r="0.8" fill="#FBBF24" className="animate-pulse" style={{animationDelay: '1s'}} />
          
          {/* Search magnifying glass */}
          <circle 
            cx="27" 
            cy="28" 
            r="3" 
            fill="none" 
            stroke="#FFFFFF" 
            strokeWidth="1.5"
            opacity="0.9"
          />
          <line 
            x1="29.5" 
            y1="30.5" 
            x2="32" 
            y2="33" 
            stroke="#FFFFFF" 
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </div>
      {showText && (
        <span className={textClassName}>
          DocuMind
        </span>
      )}
    </div>
  );
};

export default Logo;