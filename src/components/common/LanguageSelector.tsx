import { Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { languageOptions, type SupportedLanguage } from '@/i18n/translations';

export default function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useLanguage();

  return (
    <label className={`inline-flex items-center gap-2 ${compact ? '' : 'rounded-xl border border-white/40 bg-white/70 backdrop-blur-md px-3 py-2 shadow-soft'}`}>
      <Languages className="h-4 w-4 text-accent-700" />
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as SupportedLanguage)}
        className="bg-transparent text-sm text-ink-700 focus:outline-none"
        aria-label="Language selector"
      >
        {languageOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
