/**
 * 工具列表配置
 * 每个工具包含：id, title, desc, icon, accent, meta, url
 * url 为完整 HTTPS 地址（通过 Cloudflare Tunnel 暴露）
 */
const tools = [
  {
    id: 'qbittorrent',
    title: 'qBittorrent',
    desc: '下载管理，种子任务与做种状态',
    icon: 'folder',
    accent: 'cyan',
    meta: ['downloads', 'seeding'],
    url: 'https://qb.superdyland.uk'
  },
  {
    id: 'vault',
    title: 'Vault',
    desc: 'Vaultwarden 密码库，自托管凭据管理',
    icon: 'settings',
    accent: 'violet',
    meta: ['bitwarden', 'self-hosted'],
    url: 'https://vault.superdyland.uk'
  },
  {
    id: 'openclaw',
    title: 'OpenClaw',
    desc: 'AI Agent 网关，SAP AI Core Claude 接入',
    icon: 'monitor',
    accent: 'emerald',
    meta: ['claude-opus', 'aicore'],
    url: 'https://openclaw.superdyland.uk'
  },
  {
    id: 'arcade',
    title: 'Arcade',
    desc: 'Halo CMS 博客，Pump\'s Arcade 内容站',
    icon: 'photos',
    accent: 'amber',
    meta: ['halo cms', 'blog'],
    url: 'https://arcade.superdyland.uk'
  },
  {
    id: 'poker',
    title: 'Poker',
    desc: 'Poker 应用，扑克练习与训练',
    icon: 'terminal',
    accent: 'rose',
    meta: ['practice', 'training'],
    url: 'https://poker.superdyland.uk'
  },
  {
    id: 'calendar',
    title: 'Calendar',
    desc: 'Radicale CalDAV/CardDAV 日历与联系人',
    icon: 'docker',
    accent: 'blue',
    meta: ['caldav', 'carddav'],
    url: 'https://dav.superdyland.uk'
  }
]

module.exports = { tools }
