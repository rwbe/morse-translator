'use client';

import { useLanguage } from '@/context/language-context';
import { MORSE_CODE } from '@/lib/morse/morse-code';
import { cn } from '@/lib/utils';
import { AtSign, Hash, Type } from 'lucide-react';

type Category = 'letters' | 'numbers' | 'punctuation';

type MorseEntry = {
  char: string;
  morse: string;
  category: Category;
};

const categorizeChar = (char: string): Category => {
  if (/[A-Z]/.test(char)) return 'letters';
  if (/[0-9]/.test(char)) return 'numbers';
  return 'punctuation';
};

const morseEntries: MorseEntry[] = Object.entries(MORSE_CODE)
  .filter(([char]) => char !== ' ')
  .map(([char, morse]) => ({
    char,
    morse,
    category: categorizeChar(char),
  }));

export const MorseReferenceGrid = () => {
  const { t } = useLanguage();

  const letterEntries = morseEntries.filter(e => e.category === 'letters');
  const numberEntries = morseEntries.filter(e => e.category === 'numbers');
  const punctuationEntries = morseEntries.filter(e => e.category === 'punctuation');

  const renderCategory = (title: string, entries: MorseEntry[], icon: React.ReactNode) => (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        {icon}
        <span>{title}</span>
        <span className="text-[10px]">({entries.length})</span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 gap-2">
        {entries.map(entry => (
          <div
            key={entry.char}
            className={cn(
              'flex flex-col items-center justify-center p-2 rounded-lg',
              'border bg-background/50 transition-colors',
              'hover:bg-muted/50'
            )}
          >
            <span className="text-lg font-bold text-foreground">{entry.char}</span>
            <span className="text-[10px] font-mono text-muted-foreground tracking-wider">
              {entry.morse}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {renderCategory(t('letters') || 'Letters', letterEntries, <Type className="h-3 w-3" />)}
      {renderCategory(t('numbers') || 'Numbers', numberEntries, <Hash className="h-3 w-3" />)}
      {renderCategory(
        t('punctuation') || 'Punctuation',
        punctuationEntries,
        <AtSign className="h-3 w-3" />
      )}
    </div>
  );
};
