export type Language = 'en' | 'zh';

export interface Command {
  id: string;
  name: string;
  syntax: string;
  description: Record<Language, string>;
  examples: Array<{
    title: Record<Language, string>;
    code: string;
  }>;
  flags: Array<{
    flag: string;
    description: Record<Language, string>;
  }>;
  category: 'System' | 'Gateway' | 'Agent' | 'Skill' | 'Config' | 'Channel' | 'Message' | 'Node' | 'Other';
}

export const categories: Record<string, Record<Language, string>> = {
  'System': { en: 'System', zh: '系统' },
  'Gateway': { en: 'Gateway', zh: '网关' },
  'Agent': { en: 'Agent', zh: '代理' },
  'Skill': { en: 'Skill', zh: '技能' },
  'Config': { en: 'Configuration', zh: '配置' },
  'Channel': { en: 'Channel', zh: '通道' },
  'Message': { en: 'Message', zh: '消息' },
  'Node': { en: 'Node', zh: '节点' },
  'Other': { en: 'Other', zh: '其他' },
};

export const commands: Command[] = [
  // ==================== SYSTEM ====================
  {
    id: 'status',
    name: 'openclaw status',
    syntax: 'openclaw status',
    description: {
      en: 'Show channel health and recent session recipients. Displays the current status of all OpenClaw services.',
      zh: '显示通道健康状态和最近的会话接收者。展示所有 OpenClaw 服务的当前状态。'
    },
    examples: [
      {
        title: { en: 'Check system status', zh: '查看系统状态' },
        code: 'openclaw status'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'help',
    name: 'openclaw help',
    syntax: 'openclaw help [command]',
    description: {
      en: 'Display help for command. If a command is specified, detailed help for that command is shown.',
      zh: '显示命令帮助。如果指定了命令，则显示该命令的详细帮助信息。'
    },
    examples: [
      {
        title: { en: 'Show general help', zh: '显示通用帮助' },
        code: 'openclaw help'
      },
      {
        title: { en: 'Show help for gateway', zh: '显示网关命令帮助' },
        code: 'openclaw help gateway'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'version',
    name: 'openclaw --version',
    syntax: 'openclaw --version',
    description: {
      en: 'Output the version number of OpenClaw CLI.',
      zh: '输出 OpenClaw CLI 的版本号。'
    },
    examples: [
      {
        title: { en: 'Check version', zh: '查看版本' },
        code: 'openclaw --version'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'doctor',
    name: 'openclaw doctor',
    syntax: 'openclaw doctor',
    description: {
      en: 'Health checks + quick fixes for the gateway and channels. Diagnoses common issues.',
      zh: '对网关和通道进行健康检查并快速修复。诊断常见问题。'
    },
    examples: [
      {
        title: { en: 'Run health check', zh: '运行健康检查' },
        code: 'openclaw doctor'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'logs',
    name: 'openclaw logs',
    syntax: 'openclaw logs',
    description: {
      en: 'Tail gateway file logs via RPC. View real-time logs from the gateway service.',
      zh: '通过 RPC 追踪网关文件日志。查看网关服务的实时日志。'
    },
    examples: [
      {
        title: { en: 'View logs', zh: '查看日志' },
        code: 'openclaw logs'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'health',
    name: 'openclaw health',
    syntax: 'openclaw health',
    description: {
      en: 'Fetch health from the running gateway. Returns JSON health status.',
      zh: '从运行中的网关获取健康状态。返回 JSON 健康状态。'
    },
    examples: [
      {
        title: { en: 'Check gateway health', zh: '检查网关健康状态' },
        code: 'openclaw health'
      }
    ],
    flags: [],
    category: 'System'
  },
  {
    id: 'completion',
    name: 'openclaw completion',
    syntax: 'openclaw completion',
    description: {
      en: 'Generate shell completion script for bash, zsh, or fish.',
      zh: '为 bash、zsh 或 fish 生成 shell 补全脚本。'
    },
    examples: [
      {
        title: { en: 'Generate bash completion', zh: '生成 bash 补全' },
        code: 'openclaw completion bash > ~/.bashrc'
      }
    ],
    flags: [],
    category: 'System'
  },

  // ==================== GATEWAY ====================
  {
    id: 'gateway-start',
    name: 'openclaw gateway start',
    syntax: 'openclaw gateway start [options]',
    description: {
      en: 'Start the OpenClaw WebSocket Gateway service. This service handles incoming requests and routes them to appropriate agents.',
      zh: '启动 OpenClaw WebSocket 网关服务。该服务处理传入请求并将其路由到相应的代理。'
    },
    examples: [
      {
        title: { en: 'Start gateway', zh: '启动网关' },
        code: 'openclaw gateway start'
      },
      {
        title: { en: 'Start on custom port', zh: '在自定义端口启动' },
        code: 'openclaw gateway --port 18789'
      },
      {
        title: { en: 'Force start (kill existing)', zh: '强制启动（终止现有进程）' },
        code: 'openclaw gateway --force'
      },
      {
        title: { en: 'Dev mode (isolated)', zh: '开发模式（隔离状态）' },
        code: 'openclaw --dev gateway'
      }
    ],
    flags: [
      { flag: '--port <port>', description: { en: 'Port to listen on', zh: '监听的端口' } },
      { flag: '--force', description: { en: 'Kill anything bound to the default port, then start', zh: '终止占用默认端口的进程后启动' } },
      { flag: '--bg', description: { en: 'Run in background (daemon mode)', zh: '后台运行（守护进程模式）' } }
    ],
    category: 'Gateway'
  },
  {
    id: 'gateway-stop',
    name: 'openclaw gateway stop',
    syntax: 'openclaw gateway stop',
    description: {
      en: 'Stop the running OpenClaw Gateway service.',
      zh: '停止运行中的 OpenClaw 网关服务。'
    },
    examples: [
      {
        title: { en: 'Stop gateway', zh: '停止网关' },
        code: 'openclaw gateway stop'
      }
    ],
    flags: [],
    category: 'Gateway'
  },
  {
    id: 'gateway-restart',
    name: 'openclaw gateway restart',
    syntax: 'openclaw gateway restart',
    description: {
      en: 'Restart the OpenClaw Gateway service.',
      zh: '重启 OpenClaw 网关服务。'
    },
    examples: [
      {
        title: { en: 'Restart gateway', zh: '重启网关' },
        code: 'openclaw gateway restart'
      }
    ],
    flags: [],
    category: 'Gateway'
  },
  {
    id: 'gateway-status',
    name: 'openclaw gateway status',
    syntax: 'openclaw gateway status',
    description: {
      en: 'Check the status of the gateway service.',
      zh: '检查网关服务的状态。'
    },
    examples: [
      {
        title: { en: 'Check gateway status', zh: '检查网关状态' },
        code: 'openclaw gateway status'
      }
    ],
    flags: [],
    category: 'Gateway'
  },

  // ==================== AGENT ====================
  {
    id: 'agent',
    name: 'openclaw agent',
    syntax: 'openclaw agent [options]',
    description: {
      en: 'Run one agent turn via the Gateway. Talk directly to the agent using the Gateway.',
      zh: '通过网关运行一次代理回合。使用网关直接与代理对话。'
    },
    examples: [
      {
        title: { en: 'Send message to agent', zh: '向代理发送消息' },
        code: 'openclaw agent --to +15555550123 --message "Run summary" --deliver'
      }
    ],
    flags: [
      { flag: '--to <target>', description: { en: 'Target recipient', zh: '目标接收者' } },
      { flag: '--message <text>', description: { en: 'Message to send', zh: '要发送的消息' } },
      { flag: '--deliver', description: { en: 'Deliver the response', zh: '发送响应' } }
    ],
    category: 'Agent'
  },
  {
    id: 'agents-list',
    name: 'openclaw agents list',
    syntax: 'openclaw agents list',
    description: {
      en: 'List all registered agents. Manage isolated agents (workspaces, auth, routing).',
      zh: '列出所有已注册的代理。管理隔离的代理（工作区、认证、路由）。'
    },
    examples: [
      {
        title: { en: 'List all agents', zh: '列出所有代理' },
        code: 'openclaw agents list'
      }
    ],
    flags: [],
    category: 'Agent'
  },
  {
    id: 'sessions',
    name: 'openclaw sessions',
    syntax: 'openclaw sessions',
    description: {
      en: 'List stored conversation sessions. View active and past agent sessions.',
      zh: '列出存储的会话。查看活跃和过去的代理会话。'
    },
    examples: [
      {
        title: { en: 'List sessions', zh: '列出会话' },
        code: 'openclaw sessions'
      }
    ],
    flags: [],
    category: 'Agent'
  },

  // ==================== SKILL ====================
  {
    id: 'skills-list',
    name: 'openclaw skills list',
    syntax: 'openclaw skills list',
    description: {
      en: 'List and inspect available skills. View all installed capabilities.',
      zh: '列出和检查可用的技能。查看所有已安装的功能。'
    },
    examples: [
      {
        title: { en: 'List all skills', zh: '列出所有技能' },
        code: 'openclaw skills list'
      }
    ],
    flags: [],
    category: 'Skill'
  },
  {
    id: 'skills-search',
    name: 'openclaw skills search',
    syntax: 'openclaw skills search <query>',
    description: {
      en: 'Search for available skills in the registry.',
      zh: '在注册表中搜索可用技能。'
    },
    examples: [
      {
        title: { en: 'Search for python skills', zh: '搜索 Python 技能' },
        code: 'openclaw skills search python'
      }
    ],
    flags: [],
    category: 'Skill'
  },

  // ==================== CONFIG ====================
  {
    id: 'configure',
    name: 'openclaw configure',
    syntax: 'openclaw configure',
    description: {
      en: 'Interactive setup wizard for credentials, channels, gateway, and agent defaults.',
      zh: '凭证、通道、网关和代理默认设置的交互式设置向导。'
    },
    examples: [
      {
        title: { en: 'Run setup wizard', zh: '运行设置向导' },
        code: 'openclaw configure'
      }
    ],
    flags: [],
    category: 'Config'
  },
  {
    id: 'config-get',
    name: 'openclaw config get',
    syntax: 'openclaw config get <key>',
    description: {
      en: 'Get a configuration value. Non-interactive config helper.',
      zh: '获取配置值。非交互式配置助手。'
    },
    examples: [
      {
        title: { en: 'Get config value', zh: '获取配置值' },
        code: 'openclaw config get gateway.port'
      }
    ],
    flags: [],
    category: 'Config'
  },
  {
    id: 'config-set',
    name: 'openclaw config set',
    syntax: 'openclaw config set <key> <value>',
    description: {
      en: 'Set a configuration value. Updates the config file directly.',
      zh: '设置配置值。直接更新配置文件。'
    },
    examples: [
      {
        title: { en: 'Set gateway port', zh: '设置网关端口' },
        code: 'openclaw config set gateway.port 8080'
      }
    ],
    flags: [],
    category: 'Config'
  },
  {
    id: 'setup',
    name: 'openclaw setup',
    syntax: 'openclaw setup',
    description: {
      en: 'Initialize local config and agent workspace. First-time setup.',
      zh: '初始化本地配置和代理工作区。首次设置。'
    },
    examples: [
      {
        title: { en: 'Initialize OpenClaw', zh: '初始化 OpenClaw' },
        code: 'openclaw setup'
      }
    ],
    flags: [],
    category: 'Config'
  },

  // ==================== CHANNEL ====================
  {
    id: 'channels-login',
    name: 'openclaw channels login',
    syntax: 'openclaw channels login [options]',
    description: {
      en: 'Link personal messaging accounts (WhatsApp, Telegram, Discord, etc.).',
      zh: '链接个人消息账户（WhatsApp、Telegram、Discord 等）。'
    },
    examples: [
      {
        title: { en: 'Login to WhatsApp', zh: '登录 WhatsApp' },
        code: 'openclaw channels login --verbose'
      }
    ],
    flags: [
      { flag: '--verbose', description: { en: 'Show QR code and connection logs', zh: '显示二维码和连接日志' } }
    ],
    category: 'Channel'
  },
  {
    id: 'channels-list',
    name: 'openclaw channels list',
    syntax: 'openclaw channels list',
    description: {
      en: 'List all connected chat channels.',
      zh: '列出所有已连接的聊天通道。'
    },
    examples: [
      {
        title: { en: 'List channels', zh: '列出通道' },
        code: 'openclaw channels list'
      }
    ],
    flags: [],
    category: 'Channel'
  },

  // ==================== MESSAGE ====================
  {
    id: 'message-send',
    name: 'openclaw message send',
    syntax: 'openclaw message send [options]',
    description: {
      en: 'Send, read, and manage messages via connected channels.',
      zh: '通过已连接的通道发送、读取和管理消息。'
    },
    examples: [
      {
        title: { en: 'Send WhatsApp message', zh: '发送 WhatsApp 消息' },
        code: 'openclaw message send --target +15555550123 --message "Hi" --json'
      },
      {
        title: { en: 'Send Telegram message', zh: '发送 Telegram 消息' },
        code: 'openclaw message send --channel telegram --target @mychat --message "Hi"'
      }
    ],
    flags: [
      { flag: '--target <id>', description: { en: 'Target recipient ID or phone number', zh: '目标接收者 ID 或电话号码' } },
      { flag: '--message <text>', description: { en: 'Message content', zh: '消息内容' } },
      { flag: '--channel <name>', description: { en: 'Channel to use (whatsapp, telegram, etc.)', zh: '要使用的通道（whatsapp、telegram 等）' } },
      { flag: '--json', description: { en: 'Output result as JSON', zh: '以 JSON 格式输出结果' } }
    ],
    category: 'Message'
  },

  // ==================== NODE ====================
  {
    id: 'nodes-list',
    name: 'openclaw nodes list',
    syntax: 'openclaw nodes list',
    description: {
      en: 'List paired nodes. Manage gateway-owned node pairing and node commands.',
      zh: '列出已配对的节点。管理网关拥有的节点配对和节点命令。'
    },
    examples: [
      {
        title: { en: 'List nodes', zh: '列出节点' },
        code: 'openclaw nodes list'
      }
    ],
    flags: [],
    category: 'Node'
  },
  {
    id: 'node-run',
    name: 'openclaw node run',
    syntax: 'openclaw node run',
    description: {
      en: 'Run and manage the headless node host service.',
      zh: '运行和管理无头节点主机服务。'
    },
    examples: [
      {
        title: { en: 'Run node service', zh: '运行节点服务' },
        code: 'openclaw node run'
      }
    ],
    flags: [],
    category: 'Node'
  },

  // ==================== OTHER ====================
  {
    id: 'cron-list',
    name: 'openclaw cron list',
    syntax: 'openclaw cron list',
    description: {
      en: 'Manage cron jobs via the Gateway scheduler. List scheduled tasks.',
      zh: '通过网关调度器管理定时任务。列出计划任务。'
    },
    examples: [
      {
        title: { en: 'List cron jobs', zh: '列出定时任务' },
        code: 'openclaw cron list'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'memory-search',
    name: 'openclaw memory search',
    syntax: 'openclaw memory search <query>',
    description: {
      en: 'Search and reindex memory files. Find information in agent memory.',
      zh: '搜索和重新索引内存文件。在代理内存中查找信息。'
    },
    examples: [
      {
        title: { en: 'Search memory', zh: '搜索内存' },
        code: 'openclaw memory search "project notes"'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'browser-open',
    name: 'openclaw browser open',
    syntax: 'openclaw browser open <url>',
    description: {
      en: 'Manage OpenClaw\'s dedicated browser (Chrome/Chromium). Open a URL.',
      zh: '管理 OpenClaw 的专用浏览器（Chrome/Chromium）。打开 URL。'
    },
    examples: [
      {
        title: { en: 'Open URL in browser', zh: '在浏览器中打开 URL' },
        code: 'openclaw browser open https://example.com'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'update',
    name: 'openclaw update',
    syntax: 'openclaw update',
    description: {
      en: 'Update OpenClaw and inspect update channel status.',
      zh: '更新 OpenClaw 并检查更新通道状态。'
    },
    examples: [
      {
        title: { en: 'Check for updates', zh: '检查更新' },
        code: 'openclaw update'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'dashboard',
    name: 'openclaw dashboard',
    syntax: 'openclaw dashboard',
    description: {
      en: 'Open the Control UI with your current token. Web-based management interface.',
      zh: '使用当前令牌打开控制 UI。基于 Web 的管理界面。'
    },
    examples: [
      {
        title: { en: 'Open dashboard', zh: '打开仪表板' },
        code: 'openclaw dashboard'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'tui',
    name: 'openclaw tui',
    syntax: 'openclaw tui',
    description: {
      en: 'Open a terminal UI connected to the Gateway. Interactive interface.',
      zh: '打开连接到网关的终端 UI。交互式界面。'
    },
    examples: [
      {
        title: { en: 'Launch TUI', zh: '启动 TUI' },
        code: 'openclaw tui'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'onboard',
    name: 'openclaw onboard',
    syntax: 'openclaw onboard',
    description: {
      en: 'Interactive onboarding wizard for gateway, workspace, and skills.',
      zh: '网关、工作区和技能的交互式入门向导。'
    },
    examples: [
      {
        title: { en: 'Start onboarding', zh: '开始入门' },
        code: 'openclaw onboard'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'reset',
    name: 'openclaw reset',
    syntax: 'openclaw reset',
    description: {
      en: 'Reset local config/state (keeps the CLI installed).',
      zh: '重置本地配置/状态（保留已安装的 CLI）。'
    },
    examples: [
      {
        title: { en: 'Reset configuration', zh: '重置配置' },
        code: 'openclaw reset'
      }
    ],
    flags: [],
    category: 'Other'
  },
  {
    id: 'uninstall',
    name: 'openclaw uninstall',
    syntax: 'openclaw uninstall',
    description: {
      en: 'Uninstall the gateway service + local data (CLI remains).',
      zh: '卸载网关服务 + 本地数据（保留 CLI）。'
    },
    examples: [
      {
        title: { en: 'Uninstall service', zh: '卸载服务' },
        code: 'openclaw uninstall'
      }
    ],
    flags: [],
    category: 'Other'
  },
];
