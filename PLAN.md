# NAS 工具箱微信小程序 - 实现计划

## 设计方向
- 深色极简风格，玻璃拟态卡片
- 横向滑动卡片轮播作为首页主交互
- 活跃卡片放大 + 光晕效果
- 已完成 HTML 原型预览 (prototype.html)

## 项目结构

```
vx-xcx/
├── prototype.html          # 设计原型（已完成）
├── project.config.json     # 小程序项目配置
├── app.js                  # 应用入口
├── app.json                # 全局配置
├── app.wxss                # 全局样式
├── pages/
│   ├── index/              # 首页 - 卡片轮播
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   ├── index.js
│   │   └── index.json
│   └── webview/            # WebView 页面（加载 NAS 工具）
│       ├── webview.wxml
│       ├── webview.wxss
│       ├── webview.js
│       └── webview.json
├── components/
│   └── tool-card/          # 工具卡片组件
│       ├── tool-card.wxml
│       ├── tool-card.wxss
│       ├── tool-card.js
│       └── tool-card.json
├── utils/
│   └── tools.js            # 工具配置数据
└── static/
    └── icons/              # SVG 图标（转 base64 或图片）
```

## 实现步骤

1. **项目初始化** - 创建 project.config.json、app.js/json/wxss
2. **首页轮播实现** - 用 swiper 或 scroll-view 实现横向卡片滑动
3. **工具卡片组件** - 玻璃拟态样式、动画效果
4. **WebView 页面** - 点击卡片跳转到对应 NAS 服务
5. **工具数据配置** - 可扩展的工具列表

## 技术要点
- 使用 `swiper` 组件 + `previous-margin`/`next-margin` 实现卡片露出效果
- CSS 动画：缩放、透明度过渡实现活跃卡片高亮
- 个人使用，不需要登录认证
- 通过 web-view 组件加载 NAS 上的各服务页面
