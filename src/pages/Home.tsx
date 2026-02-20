import { Link } from 'react-router-dom';
import { commands } from '../data/commands';
import { useLanguage } from '../hooks/useLanguage';
import { Terminal, ArrowRight, BookOpen, Command, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home = () => {
  const { language, t } = useLanguage();

  const features = [
    {
      icon: Command,
      title: { en: 'Detailed Reference', zh: '详细参考' },
      desc: { 
        en: 'Comprehensive documentation for every command, flag, and configuration option available in the CLI.',
        zh: 'CLI 中每个命令、标志和配置选项的完整文档。'
      },
      color: 'blue'
    },
    {
      icon: Cpu,
      title: { en: 'Agent Management', zh: '代理管理' },
      desc: {
        en: 'Learn how to deploy, monitor, and scale your autonomous agents across the OpenClaw network.',
        zh: '了解如何在 OpenClaw 网络中部署、监控和扩展自主代理。'
      },
      color: 'purple'
    },
    {
      icon: BookOpen,
      title: { en: 'Practical Examples', zh: '实用示例' },
      desc: {
        en: 'Real-world usage examples for every command to help you integrate OpenClaw into your workflow quickly.',
        zh: '每个命令的真实使用示例，帮助你快速将 OpenClaw 集成到工作流中。'
      },
      color: 'emerald'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 py-12 md:px-8"
    >
      <div className="text-center mb-16">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-blue-500/20">
          <Terminal size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
          {t('OpenClaw CLI Documentation', 'OpenClaw CLI 文档')}
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t(
            'Your comprehensive guide to mastering the OpenClaw command-line interface. Manage gateways, deploy agents, and configure your system with ease.',
            '掌握 OpenClaw 命令行接口的完整指南。轻松管理网关、部署代理和配置系统。'
          )}
        </p>
        
        <div className="flex justify-center gap-4 mt-8">
          <Link
            to="/docs/status"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2 transition-all hover:scale-105"
          >
            {t('Get Started', '开始使用')} <ArrowRight size={18} />
          </Link>
          <a
            href="https://github.com/openclaw/openclaw"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-medium rounded-xl flex items-center gap-2 transition-all hover:scale-105"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          const colorClasses = {
            blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
            emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
          };
          return (
            <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                <Icon size={20} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feature.title[language]}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {feature.desc[language]}
              </p>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <h2 className="text-2xl font-bold mb-6 relative z-10">{t('Popular Commands', '热门命令')}</h2>
        <div className="grid sm:grid-cols-2 gap-4 relative z-10">
          {commands.slice(0, 6).map((cmd) => (
            <Link
              key={cmd.id}
              to={`/docs/${cmd.id}`}
              className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors group"
            >
              <code className="text-blue-300 font-mono text-sm">{cmd.name}</code>
              <ArrowRight size={16} className="text-slate-400 group-hover:text-white transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t('Total commands:', '总命令数：')} <span className="font-semibold text-slate-700 dark:text-slate-300">{commands.length}</span>
        </p>
      </div>
    </motion.div>
  );
};
