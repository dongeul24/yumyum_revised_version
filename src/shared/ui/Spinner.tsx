import React from 'react';

interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'white' | 'gray';
  text?: string;
  className?: string;
}

const Spinner = ({ size = 'md', color = 'primary', text, className = '' }: SpinnerProps) => {
  const sizeClasses = {
    xs: 'w-3 h-3 border',
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
    xl: 'w-12 h-12 border-4',
  };

  const colorClasses = {
    primary: 'border-gray-200 border-t-primary',
    white: 'border-gray-300 border-t-white',
    gray: 'border-gray-200 border-t-gray-600',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin rounded-full`} />
      {text && <p className="text-sm font-medium text-gray-500">{text}</p>}
    </div>
  );
};

export default Spinner;
