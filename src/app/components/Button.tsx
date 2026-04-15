import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  variant?: 'primary' | 'outline';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  isLoading,
  loadingText,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'left',
  children,
  className,
  ...props
}) => {
  const baseStyles = "w-full py-3.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed";
  
  const primaryStyles = "bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white hover:from-[#1D4ED8] hover:to-[#1E3A8A]";
  
  const outlineStyles = "border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#2463EB]";
  
  const selectedVariantStyles = variant === 'primary' ? primaryStyles : outlineStyles;

  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`${baseStyles} ${selectedVariantStyles} ${className}`}
    >
      {isLoading ? (
        <>
          <span>{loadingText || children}</span>
          <div className="flex gap-1">
            <div className={`w-1.5 h-1.5 ${variant === 'primary' ? 'bg-white' : 'bg-[#2463EB]'} rounded-full animate-dot-bounce`}></div>
            <div className={`w-1.5 h-1.5 ${variant === 'primary' ? 'bg-white' : 'bg-[#2463EB]'} rounded-full animate-dot-bounce-delay-1`}></div>
            <div className={`w-1.5 h-1.5 ${variant === 'primary' ? 'bg-white' : 'bg-[#2463EB]'} rounded-full animate-dot-bounce-delay-2`}></div>
          </div>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" />}
        </>
      )}
    </button>
  );
};

export default Button;
