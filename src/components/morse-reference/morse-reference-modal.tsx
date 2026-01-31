'use client';

import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { useAudioPlayer } from '@/hooks/use-audio-player';
import { MORSE_CODE } from '@/lib/morse/morse-code';
import { cn } from '@/lib/utils';
import { AtSign, BookOpen, Grid3X3, Hash, Search, Type, Volume2, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

type Category = 'all' | 'letters' | 'numbers' | 'punctuation';

type MorseEntry = {
  char: string;
  morse: string;
  category: Exclude<Category, 'all'>;
};

// figure out which category a character belongs to
const categorizeChar = (char: string): Exclude<Category, 'all'> => {
  if (/[A-Z]/.test(char)) return 'letters';
  if (/[0-9]/.test(char)) return 'numbers';
  return 'punctuation';
};

// build the morse entries list from the morse map
const morseEntries: MorseEntry[] = Object.entries(MORSE_CODE)
  .filter(([char]) => char !== ' ')
  .map(([char, morse]) => ({
    char,
    morse,
    category: categorizeChar(char),
  }));

export const MorseReferenceModal = () => {
  const { t } = useLanguage() as { t: (key: string) => string };
  const { playMorse, isPlaying, currentChar } = useAudioPlayer();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  // filter entries based on category and search
  const filteredEntries = useMemo(() => {
    return morseEntries.filter(entry => {
      const matchesCategory = activeCategory === 'all' || entry.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        entry.char.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.morse.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // play morse for a specific character
  const handlePlayMorse = useCallback(
    (char: string, morse: string) => {
      playMorse(morse, char);
    },
    [playMorse]
  );

  // allow keyboard interaction (enter / space)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, char: string, morse: string) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePlayMorse(char, morse);
      }
    },
    [handlePlayMorse]
  );

  // close modal when pressing escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  // categories used by the filter buttons
  const categories = [
    {
      key: 'all' as Category,
      label: t('allCategories') || 'All',
      icon: <Grid3X3 className="h-3 w-3" />,
    },
    {
      key: 'letters' as Category,
      label: t('letters') || 'ABC',
      icon: <Type className="h-3 w-3" />,
    },
    {
      key: 'numbers' as Category,
      label: t('numbers') || '123',
      icon: <Hash className="h-3 w-3" />,
    },
    {
      key: 'punctuation' as Category,
      label: t('punctuation') || '!@#',
      icon: <AtSign className="h-3 w-3" />,
    },
  ];

  return (
    <>
      {/* trigger button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="hover:bg-primary/10 hover:text-primary transition-colors"
        title={t('morseReference') || 'Morse Reference'}
      >
        <BookOpen className="h-5 w-5" />
      </Button>

      {/* modal container */}
      <div
        className={cn(
          'fixed inset-0 z-50 transition-all duration-300',
          isOpen ? 'visible' : 'invisible pointer-events-none'
        )}
      >
        {/* backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300',
            'md:bg-transparent md:backdrop-blur-none md:pointer-events-none',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsOpen(false)}
        />

        {/* mobile modal */}
        <div
          className={cn(
            'md:hidden absolute inset-4 m-auto max-w-md max-h-[80vh]',
            'bg-card border border-border rounded-3xl shadow-2xl overflow-hidden',
            'transition-all duration-500',
            isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          )}
        >
          <ModalContent
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            categories={categories}
            filteredEntries={filteredEntries}
            handlePlayMorse={handlePlayMorse}
            handleKeyDown={handleKeyDown}
            isPlaying={isPlaying}
            currentChar={currentChar}
            t={t}
          />
        </div>

        {/* desktop panel */}
        <div
          className={cn(
            'hidden md:block absolute right-4 top-32 bottom-4 w-80 lg:w-96',
            'bg-card/95 backdrop-blur-md border border-border shadow-2xl overflow-hidden',
            'transition-all duration-500 ease-out',
            isOpen ? 'opacity-100 translate-x-0 rounded-[2rem]' : 'opacity-0 translate-x-full'
          )}
          style={{
            clipPath: isOpen ? 'ellipse(150% 100% at 100% 50%)' : 'ellipse(0% 0% at 100% 50%)',
          }}
        >
          <ModalContent
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            categories={categories}
            filteredEntries={filteredEntries}
            handlePlayMorse={handlePlayMorse}
            handleKeyDown={handleKeyDown}
            isPlaying={isPlaying}
            currentChar={currentChar}
            t={t}
          />
        </div>
      </div>
    </>
  );
};

// modal props
type ModalContentProps = {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: Category;
  setActiveCategory: (c: Category) => void;
  categories: { key: Category; label: string; icon: React.ReactNode }[];
  filteredEntries: MorseEntry[];
  handlePlayMorse: (char: string, morse: string) => void;
  handleKeyDown: (e: React.KeyboardEvent, char: string, morse: string) => void;
  isPlaying: boolean;
  currentChar: string | null;
  t: (key: string) => string;
};

const ModalContent = ({
  isOpen,
  onClose,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categories,
  filteredEntries,
  handlePlayMorse,
  handleKeyDown,
  isPlaying,
  currentChar,
  t,
}: ModalContentProps) => (
  <div className="flex flex-col h-full">
    {/* header */}
    <div className="flex items-center justify-between p-4 border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-primary/10">
          <BookOpen className="h-4 w-4 text-primary" />
        </div>
        <h2 className="text-lg font-bold">{t('morseReference') || 'Morse Reference'}</h2>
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

    {/* search */}
    <div className="p-3 border-b border-border/30">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder={t('searchMorse') || 'Search...'}
          className="w-full pl-9 pr-9 py-2 text-sm rounded-xl bg-background/50 border border-border outline-none focus:ring-2 focus:ring-primary/50"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>

    {/* category filters */}
    <div className="flex gap-1 p-2 border-b border-border/30 overflow-x-auto">
      {categories.map(cat => (
        <Button
          key={cat.key}
          variant={activeCategory === cat.key ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveCategory(cat.key)}
          className={cn(
            'h-7 px-2 text-xs gap-1 rounded-lg flex-shrink-0',
            activeCategory === cat.key && 'shadow-md'
          )}
        >
          {cat.icon}
          <span className="hidden sm:inline">{cat.label}</span>
        </Button>
      ))}
    </div>

    {/* grid */}
    <div className="flex-1 overflow-y-auto p-3">
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
        {filteredEntries.map(entry => {
          const isActive = isPlaying && currentChar === entry.char;

          return (
            <button
              key={entry.char}
              onClick={() => handlePlayMorse(entry.char, entry.morse)}
              onKeyDown={e => handleKeyDown(e, entry.char, entry.morse)}
              tabIndex={isOpen ? 0 : -1}
              className={cn(
                'group relative flex flex-col items-center justify-center p-2 rounded-xl border',
                'bg-background/50 transition-all duration-200',
                'hover:bg-primary/10 hover:border-primary/50 hover:shadow-md hover:scale-105',
                'focus:outline-none focus:ring-2 focus:ring-primary',
                isActive && 'bg-primary/20 border-primary shadow-lg scale-110'
              )}
            >
              <span className={cn('text-lg font-bold', isActive && 'text-primary animate-pulse')}>
                {entry.char}
              </span>
              <span
                className={cn(
                  'text-[10px] font-mono text-muted-foreground tracking-wider',
                  isActive && 'text-primary'
                )}
              >
                {entry.morse}
              </span>
              {isActive && (
                <Volume2 className="absolute -top-1 -right-1 h-3 w-3 text-primary animate-bounce" />
              )}
            </button>
          );
        })}
      </div>

      {/* empty state */}
      {filteredEntries.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">{t('noResults') || 'No results found'}</p>
        </div>
      )}
    </div>

    {/* footer */}
    <div className="p-3 border-t border-border/30 bg-gradient-to-r from-transparent to-primary/5">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {filteredEntries.length}/{morseEntries.length} {t('characters') || 'chars'}
        </span>
        {isPlaying && currentChar && (
          <span className="flex items-center gap-1 text-primary font-medium">
            <Volume2 className="h-3 w-3 animate-pulse" />
            {currentChar}
          </span>
        )}
      </div>
    </div>
  </div>
);
