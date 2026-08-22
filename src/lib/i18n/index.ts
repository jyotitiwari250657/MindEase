import { en, type TranslationKey } from './dictionaries/en';
import { hi } from './dictionaries/hi';
import type { LanguageCode } from '../../types';

const dictionaries: Record<LanguageCode, Record<TranslationKey, string>> = {
  en,
  hi,
};

export function translate(
  key: TranslationKey,
  lang: LanguageCode = 'en',
  replacements?: Record<string, string | number>
): string {
  const dict = dictionaries[lang] || dictionaries.en;
  let text = dict[key] || dictionaries.en[key] || (key as string);

  if (replacements) {
    for (const [rKey, rVal] of Object.entries(replacements)) {
      text = text.replace(new RegExp(`\\{${rKey}\\}`, 'g'), String(rVal));
    }
  }

  return text;
}

export { type TranslationKey };
