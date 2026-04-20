import React from 'react';
import { clsx } from 'clsx';

const Card = React.forwardRef(({ children, className, variant = 'default', ...props }, ref) => {
  const variantClasses = {
    default: 'card',
    elegant: 'card-advanced',
  };

  return (
    <div ref={ref} className={clsx(variantClasses[variant], className)} {...props}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';

const CardHeader = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <div ref={ref} className={clsx('p-6 pb-4', className)} {...props}>
      {children}
    </div>
  );
});

CardHeader.displayName = 'CardHeader';

const CardContent = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <div ref={ref} className={clsx('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
});

CardContent.displayName = 'CardContent';

const CardTitle = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <h3 ref={ref} className={clsx('text-lg font-semibold leading-none tracking-tight', className)} {...props}>
      {children}
    </h3>
  );
});

CardTitle.displayName = 'CardTitle';

const CardFooter = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <div ref={ref} className={clsx('p-6 pt-4 border-t border-border-default', className)} {...props}>
      {children}
    </div>
  );
});

CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardContent, CardFooter };
