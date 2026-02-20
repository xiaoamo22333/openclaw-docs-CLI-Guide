import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'framer-motion';

export const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
      className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
      aria-label="Toggle language"
    >
      <motion.span
        key={language}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={language === 'zh' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}
      >
        中
      </motion.span>
      <span className="text-slate-300 dark:text-slate-600">/</span>
      <motion.span
        key={language + 'en'}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={language === 'en' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}
      >
        EN
      </motion.span>
    </button>
  );
};
