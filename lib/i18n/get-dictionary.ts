import { dictionaries, type Dictionary, type Language } from './dictionaries'

export function getDictionary(lang: Language): Dictionary {
  return dictionaries[lang]
}
