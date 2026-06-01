import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import './Modal.css';

const Modal = ({ isOpen, onClose, children, title }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('modal-blur-active');
      
      if (window.lenis) window.lenis.stop();
      
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.classList.remove('modal-blur-active');
      
      if (window.lenis) window.lenis.start();
      
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div 
        className="modal-container glass-strong" 
        ref={modalRef} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Using Tailwind for absolute precision */}
        <div className="flex items-center justify-between px-6 py-4 sm:px-8 sm:py-6 border-b border-border bg-surface/90">
          <h2 className="text-xl sm:text-2xl font-bold text-primary truncate pr-4">
            {title}
          </h2>
          <button 
            className="p-2 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary shrink-0" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body - The scroll container */}
        <div 
          className="modal-body custom-scrollbar" 
          data-lenis-prevent
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
