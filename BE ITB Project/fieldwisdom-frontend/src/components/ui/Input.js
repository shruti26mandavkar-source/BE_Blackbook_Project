import React from 'react';
import { clsx } from 'clsx';

const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => {
  return <input ref={ref} type={type} className={clsx('form-input', className)} {...props} />;
});

Input.displayName = 'Input';

export default Input;
