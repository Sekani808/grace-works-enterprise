import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const Logo = ({ size = 'md', showText = true }: LogoProps) => {
  const sizes = {
    sm: { container: 'w-9 h-9', letters: 'text-sm', text: 'text-base' },
    md: { container: 'w-11 h-11', letters: 'text-base', text: 'text-lg' },
    lg: { container: 'w-14 h-14', letters: 'text-lg', text: 'text-xl' },
  };

  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      {/* Modern Logo Icon */}
      <div className={`${sizes[size].container} rounded-xl bg-gradient-to-br from-accent via-accent to-primary flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-lg relative overflow-hidden`}>
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-80" />
        {/* Logo letters */}
        <span className={`${sizes[size].letters} font-black text-white relative z-10 tracking-tight`}>
          GRACE WORKS Enterprises
        </span>
      </div>
      {showText && (
        <div className={`${sizes[size].text} font-bold text-foreground leading-tight hidden sm:block`}>
          <span className="text-accent">GRACE WORKS</span>
          <span className="text-foreground"> Enterprise</span>
        </div>
      )}
    </Link>
  );
};

export default Logo;
