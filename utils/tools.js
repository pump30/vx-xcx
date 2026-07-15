/**
 * 工具列表配置
 * 每个工具包含：id, title, desc, icon(base64 svg path), accent, meta, url
 * url 为 NAS 上对应服务的地址路径（相对于 nasBaseUrl）
 */
const tools = [
  {
    id: 'files',
    title: 'Files',
    desc: '浏览和管理 NAS 上的所有文件与文件夹',
    icon: 'folder',
    accent: 'cyan',
    meta: ['2.4 TB used', '8 TB total'],
    url: '/file'
  },
  {
    id: 'docker',
    title: 'Docker',
    desc: '管理容器、镜像与服务编排',
    icon: 'docker',
    accent: 'violet',
    meta: ['12 running', '3 stopped'],
    url: '/docker'
  },
  {
    id: 'monitor',
    title: 'Monitor',
    desc: '实时系统状态、CPU、内存与磁盘健康',
    icon: 'monitor',
    accent: 'emerald',
    meta: ['CPU 23%', 'RAM 4.2 GB'],
    url: '/monitor'
  },
  {
    id: 'terminal',
    title: 'Terminal',
    desc: '远程 SSH 终端，随时连接 NAS',
    icon: 'terminal',
    accent: 'amber',
    meta: ['zsh', 'last: 2h ago'],
    url: '/terminal'
  },
  {
    id: 'photos',
    title: 'Photos',
    desc: '相册管理、AI 分类与时间线浏览',
    icon: 'photos',
    accent: 'rose',
    meta: ['28,431 photos', '142 GB'],
    url: '/photos'
  },
  {
    id: 'settings',
    title: 'Settings',
    desc: '网络、用户、权限与系统配置',
    icon: 'settings',
    accent: 'blue',
    meta: ['v4.2.1', 'up 47 days'],
    url: '/settings'
  }
]

module.exports = { tools }
