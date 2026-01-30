'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { MorseReferenceGrid } from './morse-reference-grid';
import { BookOpen, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const MorseReferenceModal = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  // Fechar com Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  return (
    <>
      {/* Botão Trigger */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="hover:bg-primary/10 hover:text-primary transition-colors"
        title={t('morseReference') || 'Morse Reference'}
        data-testid="morse-reference-trigger"
      >
        <BookOpen className="h-5 w-5" />
      </Button>

      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-50 transition-all duration-300',
          isOpen ? 'visible' : 'invisible pointer-events-none'
        )}
      >
        {/* Backdrop (só bloqueia no mobile) */}
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-300',
            'bg-black/20 backdrop-blur-sm',
            'md:bg-transparent md:backdrop-blur-none md:pointer-events-none',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsOpen(false)}
        />

        {/* Mobile: Modal Centralizado */}
        <div
          className={cn(
            'md:hidden absolute inset-4 m-auto max-w-md max-h-[80vh]',
            'bg-card border border-border rounded-3xl shadow-2xl overflow-hidden',
            'transition-all duration-500',
            isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-8'
          )}
        >
          <ModalContent onClose={() => setIsOpen(false)} t={t} />
        </div>

        {/* Desktop: Painel Lateral com Animação de Leque */}
        <div
          className={cn(
            'hidden md:block absolute right-4 top-32 bottom-4 w-80 lg:w-96',
            'bg-card/95 backdrop-blur-md border border-border shadow-2xl overflow-hidden',
            'transition-all duration-500 ease-out',
            isOpen
              ? 'opacity-100 translate-x-0 rounded-[2rem]'
              : 'opacity-0 translate-x-full rounded-[4rem]'
          )}
          style={{
            transformOrigin: 'right center',
            clipPath: isOpen ? 'ellipse(150% 100% at 100% 50%)' : 'ellipse(0% 0% at 100% 50%)',
          }}
        >
          <ModalContent onClose={() => setIsOpen(false)} t={t} />
        </div>
      </div>
    </>
  );
};

type ModalContentProps = {
  onClose: () => void;
  t: (key: string) => string;
};

const ModalContent = ({ onClose, t }: ModalContentProps) => (
  <div className="flex flex-col h-full">
    {/* Header */}
    <div className="flex items-center justify-between p-4 border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-primary/10">
          <BookOpen className="h-4 w-4 text-primary" />
        </div>
        <h2 className="text-lg font-bold text-foreground">
          {t('morseReference') || 'Morse Reference'}
        </h2>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="h-8 w-8 rounded-full hover:bg-destructive/10 hover:text-destructive"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>

    {/* Content */}
    <div className="flex-1 overflow-y-auto p-4">
      <MorseReferenceGrid />
    </div>
  </div>
);
