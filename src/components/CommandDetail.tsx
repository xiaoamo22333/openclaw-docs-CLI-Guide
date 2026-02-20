import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { commands, categories } from '../data/commands';
import { useLanguage } from '../hooks/useLanguage';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const CommandDetail = () => {
  const { commandId } = useParams();
  const command = commands.find((c) => c.id === commandId);
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!command) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <h2 className="text-2xl font-bold mb-4">{t('Command not found', '未找到命令')}</h2>
        <Link to="/" className="text-blue-500 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> {t('Back to home', '返回首页')}
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto px-4 py-8 md:px-8"
    >
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          {t('Back to list', '返回列表')}
        </Link>
        
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {command.name}
          </h1>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            {categories[command.category]?.[language] || command.category}
          </span>
        </div>
        
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mt-4">
          {command.description[language]}
        </p>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
            {t('Usage', '用法')}
          </h2>
          <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto border border-slate-800 shadow-lg group relative">
            <code className="text-blue-400 font-mono text-sm block">
              {command.syntax}
            </code>
            <button
              onClick={() => copyToClipboard(command.syntax, 'syntax')}
              className="absolute right-3 top-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100"
              title={t('Copy to clipboard', '复制到剪贴板')}
            >
              {copied === 'syntax' ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            </button>
          </div>
        </section>

        {command.flags.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
              {t('Flags & Options', '标志和选项')}
            </h2>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 font-semibold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4">{t('Flag', '标志')}</th>
                    <th className="px-6 py-4">{t('Description', '描述')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {command.flags.map((flag) => (
                    <tr key={flag.flag} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-mono text-blue-600 dark:text-blue-400 whitespace-nowrap">
                        {flag.flag}
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                        {flag.description[language]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            {t('Examples', '示例')}
          </h2>
          <div className="grid gap-6">
            {command.examples.map((example, index) => (
              <div key={index} className="space-y-2 group">
                <div className="text-sm font-medium text-slate-700 dark:text-slate-200 pl-1">
                  {example.title[language]}
                </div>
                <div className="relative">
                  <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 shadow-md">
                    <code className="text-emerald-400 font-mono text-sm block whitespace-pre overflow-x-auto pb-1">
                      <span className="text-slate-500 select-none">$ </span>{example.code}
                    </code>
                  </div>
                  <button
                    onClick={() => copyToClipboard(example.code, `ex-${index}`)}
                    className="absolute right-3 top-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-slate-700"
                    title={t('Copy to clipboard', '复制到剪贴板')}
                  >
                    {copied === `ex-${index}` ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
};
