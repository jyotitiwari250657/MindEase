import { en, type TranslationKey } from './dictionaries/en';
import { hi } from './dictionaries/hi';
import { ta } from './dictionaries/ta';
import { bn } from './dictionaries/bn';
import { te } from './dictionaries/te';
import { mr } from './dictionaries/mr';
import { gu } from './dictionaries/gu';
import { kn } from './dictionaries/kn';
import type { LanguageCode } from '../../types';

const dictionaries: Record<LanguageCode, Record<TranslationKey, string>> = {
  en,
  hi,
  ta,
  bn,
  te,
  mr,
  gu,
  kn,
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
