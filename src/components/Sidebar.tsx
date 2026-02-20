import { useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { commands, categories } from '../data/commands';
import { useLanguage } from '../hooks/useLanguage';
import { Terminal, Box, Cpu, Layers, Settings, MessageSquare, Server, Sparkles } from 'lucide-react';

const CATEGORY_ICONS = {
  System: Terminal,
  Gateway: Box,
  Agent: Cpu,
  Skill: Layers,
  Config: Settings,
  Channel: MessageSquare,
  Message: MessageSquare,
  Node: Server,
  Other: Sparkles,
};

export const Sidebar = ({ className = "w-64 h-screen sticky top-0 border-r border-slate-200 dark:border-slate-800 hidden md:block" }: { className?: string }) => {
  const { language } = useLanguage();
  
  const groupedCommands = useMemo(() => {
    const groups = {} as Record<string, typeof commands>;
    commands.forEach(cmd => {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, []);

  return (
    <aside className={`bg-white dark:bg-slate-900 overflow-y-auto ${className}`}>
      <div className="p-6">
        <h1 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Terminal size={18} />
          </div>
          <span>OpenClaw</span>
        </h1>

        <nav className="space-y-6">
          {Object.entries(groupedCommands).map(([category, cmds]) => {
            const Icon = CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS] || Terminal;
            
            return (
              <div key={category}>
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2 px-2">
                  <Icon size={14} />
                  {categories[category]?.[language] || category}
                </h2>
                <ul className="space-y-0.5">
                  {cmds.map((cmd) => (
                    <li key={cmd.id}>
                      <NavLink
                        to={`/docs/${cmd.id}`}
                        className={({ isActive }) =>
                          `block px-3 py-1.5 rounded-md text-sm transition-colors ${
                            isActive
                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 font-medium'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`
                        }
                        title={cmd.description[language]}
                      >
                        {cmd.name.replace('openclaw ', '')}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
