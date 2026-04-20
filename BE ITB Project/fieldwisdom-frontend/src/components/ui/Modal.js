import React from 'react';
import { clsx } from 'clsx';

const Modal = ({ isOpen, onClose, children, className, ...props }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      {/* Modal content */}
      <div
        className={clsx(
          'relative bg-canvas-overlay border border-border-default rounded-lg shadow-large max-w-md w-full mx-4',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  );
};

const ModalHeader = ({ children, className, ...props }) => (
  <div className={clsx('p-6 pb-4 border-b border-border-default', className)} {...props}>
    {children}
  </div>
);

const ModalContent = ({ children, className, ...props }) => (
  <div className={clsx('p-6', className)} {...props}>
    {children}
  </div>
);

const ModalFooter = ({ children, className, ...props }) => (
  <div className={clsx('p-6 pt-4 border-t border-border-default flex justify-end space-x-3', className)} {...props}>
    {children}
  </div>
);

export { Modal, ModalHeader, ModalContent, ModalFooter };
