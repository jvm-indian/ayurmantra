import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary', 
  isLoading,
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-2 text-lg font-serif transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hand-border border tracking-wide";
  
  const variants = {
    primary: "bg-ojas-rose text-white border-ojas-rose hover:bg-white hover:text-ojas-rose hover:shadow-md",
    secondary: "bg-white text-ojas-dark border-ojas-sage hover:border-ojas-olive hover:bg-ojas-paper",
    ghost: "border-transparent text-ojas-olive hover:bg-ojas-sage/20 hover:text-ojas-dark italic",
    danger: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
};

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => {
  return (
    <div className={cn("paper-card p-6 relative overflow-hidden", className)} {...props}>
      {children}
    </div>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  return (
    <input 
      className={cn(
        "flex h-12 w-full bg-white border-b-2 border-ojas-sage/30 px-3 py-2 text-lg text-ojas-dark placeholder:text-ojas-sage/70 placeholder:italic focus:outline-none focus:border-ojas-rose focus:bg-ojas-paper/50 transition-colors rounded-t-sm", 
        className
      )}
      {...props}
    />
  );
};

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'success' | 'warning' | 'default' }> = ({ children, variant = 'default' }) => {
  const styles = {
    default: "bg-ojas-sage/20 text-ojas-dark border-ojas-sage",
    success: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
  };
  
  return (
    <span className={cn("inline-flex items-center px-3 py-1 text-sm font-serif border border-dashed rounded-full", styles[variant])}>
      {children}
    </span>
  );
};
