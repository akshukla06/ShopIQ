'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { RebelAuth } from '@/components/rebel-auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signup' | 'signin' | 'forgot';
}

export function AuthModal({ isOpen, onClose, initialMode = 'signin' }: AuthModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fade-in">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[var(--neutral-900)]/65 backdrop-blur-md"
      />

      <div className="relative w-full max-w-4xl z-10 my-auto">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-30 w-11 h-11 rounded-xl bg-[var(--bg-elevated)] hover:bg-[var(--color-primary-soft)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] border border-[var(--border-subtle)] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <RebelAuth
          initialMode={initialMode}
          onSuccess={onClose}
          isModal={true}
        />
      </div>
    </div>
  );
}
