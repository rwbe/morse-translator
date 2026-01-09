import { playMorseCode } from '@/lib/morse/audio';
import { textToMorse } from '@/lib/morse/converter';
import { isValidMorse, morseToText } from '@/lib/morse/reverse-converter';
import { speakText } from '@/lib/speech';
import { ChangeEvent, useEffect, useState } from 'react';
import { toast } from './use-toast';

type ModeType = 'input' | 'output';
type TranslationMode = 'textToMorse' | 'morseToText';

const TRANSLATION_DEBOUNCE_DELAY = 300;

export const useTranslator = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [mode, setMode] = useState<TranslationMode>('textToMorse');

  useEffect(() => {
    const translate = () => {
      if (mode === 'textToMorse') {
        setOutputText(textToMorse(inputText));
      } else {
        if (inputText.trim() === '') {
          setOutputText('');
        } else if (isValidMorse(inputText)) {
          setOutputText(morseToText(inputText));
        } else {
          setOutputText('');
        }
      }
    };

    const timeoutId = setTimeout(translate, TRANSLATION_DEBOUNCE_DELAY);
    return () => clearTimeout(timeoutId);
  }, [inputText, mode]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  const handleCopy = async (type: ModeType) => {
    const isInput = type === 'input';
    const text = isInput ? inputText : outputText;
    await navigator.clipboard.writeText(text);

    const toastTitle = isInput ? 'Text copied successfully!' : 'Morse code copied successfully!';
    toast({ variant: 'success', title: toastTitle });
  };

  const handleSpeak = (type: ModeType) => {
    if (type === 'input') {
      if (mode === 'textToMorse') {
        speakText(inputText);
      } else {
        playMorseCode(inputText);
      }
    } else {
      if (mode === 'textToMorse') {
        playMorseCode(outputText);
      } else {
        speakText(outputText);
      }
    }
  };

  const toggleMode = () => {
    setInputText('');
    setOutputText('');
    setMode(prev => (prev === 'textToMorse' ? 'morseToText' : 'textToMorse'));
  };

  return {
    actions: { handleChange, handleCopy, handleSpeak, toggleMode },
    states: { inputText, outputText, mode },
  };
};
