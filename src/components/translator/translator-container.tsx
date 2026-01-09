'use client';

import { useLanguage } from '@/context/language-context';
import { useTranslator } from '@/hooks/use-translator';
import { DirectionToggle } from './direction-toggle';
import { TranslatorPanel } from './translator-panel';

export const TranslatorContainer = () => {
  const { actions, states } = useTranslator();
  const { t } = useLanguage();

  const isTextToMorse = states.mode === 'textToMorse';
  const inputLabel = isTextToMorse ? t('textInput') : t('morseCode');
  const outputLabel = isTextToMorse ? t('morseCode') : t('textInput');
  const inputPlaceholder = isTextToMorse ? t('typeOrPaste') : t('morseInput');
  const outputPlaceholder = isTextToMorse ? t('morseOutput') : t('textOutput');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-center">
        <DirectionToggle mode={states.mode} onToggle={actions.toggleMode} />
      </div>

      {/* Desktop layout - Side by side */}
      <div className="hidden md:grid grid-cols-2 gap-6 flex-1">
        {/* Input Panel */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">{inputLabel}</label>
          <TranslatorPanel
            disabled={false}
            text={states.inputText}
            placeholder={inputPlaceholder}
            mode={states.mode}
            panelType="input"
            actions={{
              handleChange: actions.handleChange,
              handleCopy: () => actions.handleCopy('input'),
              handleSpeak: () => actions.handleSpeak('input'),
            }}
          />
        </div>

        {/* Output Panel */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">{outputLabel}</label>
          <TranslatorPanel
            disabled={true}
            text={states.outputText}
            placeholder={outputPlaceholder}
            mode={states.mode}
            panelType="output"
            actions={{
              handleChange: actions.handleChange,
              handleCopy: () => actions.handleCopy('output'),
              handleSpeak: () => actions.handleSpeak('output'),
            }}
          />
        </div>
      </div>

      {/* Mobile layout - stacked vertically */}
      <div className="md:hidden space-y-4 flex-1">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">{inputLabel}</label>
          <TranslatorPanel
            disabled={false}
            text={states.inputText}
            placeholder={inputPlaceholder}
            mode={states.mode}
            panelType="input"
            actions={{
              handleChange: actions.handleChange,
              handleCopy: () => actions.handleCopy('input'),
              handleSpeak: () => actions.handleSpeak('input'),
            }}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">{outputLabel}</label>
          <TranslatorPanel
            disabled={true}
            text={states.outputText}
            placeholder={outputPlaceholder}
            mode={states.mode}
            panelType="output"
            actions={{
              handleChange: actions.handleChange,
              handleCopy: () => actions.handleCopy('output'),
              handleSpeak: () => actions.handleSpeak('output'),
            }}
          />
        </div>
      </div>
    </div>
  );
};
