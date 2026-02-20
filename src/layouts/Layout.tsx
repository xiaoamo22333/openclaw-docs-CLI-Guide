import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageToggle } from '../components/LanguageToggle';
import { Search } from '../components/Search';
import { useLanguage } from '../hooks/useLanguage';
import { Menu, Github, X } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900/40">
      {/* Sidebar for Desktop */}
      <Sidebar className="hidden md:block w-72 shrink-0 h-screen overflow-y-auto border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0" />

      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        {/* Header */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
          <div className="px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>
              <span className="font-bold text-lg text-slate-900 dark:text-white">{t('Docs', '文档')}</span>
            </div>

            <div className="flex-1 max-w-xl mx-auto hidden md:block relative z-40">
              <Search />
            </div>

            <div className="flex items-center gap-1">
              <LanguageToggle />
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <ThemeToggle />
            </div>
          </div>
          
          {/* Mobile Search Bar */}
          <div className="px-4 pb-3 md:hidden relative z-20">
            <Search />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth w-full max-w-5xl mx-auto">
          <Outlet />
          
          <footer className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400 pb-8">
            <p>© {new Date().getFullYear()} OpenClaw. {t('All rights reserved.', '保留所有权利。')}</p>
            <p className="mt-2 text-xs opacity-75">{t('Built with Bun & React', '使用 Bun 和 React 构建')}</p>
          </footer>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-3/4 max-w-xs bg-white dark:bg-slate-900 shadow-2xl z-50 md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-lg">{t('Menu', '菜单')}</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto" onClick={() => setIsMobileMenuOpen(false)}>
                <Sidebar className="block w-full h-full border-none shadow-none sticky top-0" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
