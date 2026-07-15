# NAS 后端部署

## 架构

```
微信小程序 / 浏览器
      ↓ HTTPS
nas.superdyland.uk (Cloudflare Tunnel)
      ↓ HTTP :8091
nas-portal (nginx:alpine 容器)
      ↓
/zspace/appdata/nas-portal/html/  (静态资源)
```

## 已部署内容

| 项目 | 值 |
|------|-----|
| 公网入口 | https://nas.superdyland.uk |
| 容器名 | `nas-portal` |
| 镜像 | `nginx:alpine` |
| 宿主端口 | `127.0.0.1:8091 -> 80` |
| Cloudflare Tunnel | `c301eb1f-8c29-4adb-b429-4ed1979484f3` |
| DNS 记录 | `nas.superdyland.uk` CNAME → tunnel（Proxied） |

## 目录结构（NAS 上）

```
/zspace/appdata/nas-portal/
├── html/
│   └── index.html          # Landing page (当前是 prototype)
└── nginx-conf/
    └── default.conf        # nginx 站点配置
```

## 常用运维命令

### 启动/重启容器

```bash
sudo docker run -d \
  --name nas-portal \
  --restart unless-stopped \
  -p 127.0.0.1:8091:80 \
  -v /zspace/appdata/nas-portal/html:/usr/share/nginx/html:ro \
  -v /zspace/appdata/nas-portal/nginx-conf/default.conf:/etc/nginx/conf.d/default.conf:ro \
  nginx:alpine
```

### 查看日志

```bash
sudo docker logs -f nas-portal
```

### 更新静态资源

```bash
# 在本地
cat new-index.html | base64 | ssh nas "cat > /tmp/x.b64 && \
  echo '密码' | sudo -S bash -c 'base64 -d /tmp/x.b64 > /zspace/appdata/nas-portal/html/index.html'"
```

### 重启（改配置后）

```bash
sudo docker restart nas-portal
```

## Cloudflare 配置

已通过 Cloudflare API 完成，ingress 中新增：

```json
{"hostname": "nas.superdyland.uk", "service": "http://127.0.0.1:8091"}
```

DNS CNAME 记录 `nas.superdyland.uk` → `c301eb1f-8c29-4adb-b429-4ed1979484f3.cfargotunnel.com`（Proxied）。

## 验证

```bash
curl https://nas.superdyland.uk/health
# 期望: ok

curl -I https://nas.superdyland.uk/
# 期望: HTTP/2 200
```

## 微信小程序 web-view 配置

在微信公众平台后台 → 设置 → 服务器域名 → **业务域名** 中添加：

```
https://nas.superdyland.uk
https://qb.superdyland.uk
https://vault.superdyland.uk
https://openclaw.superdyland.uk
https://arcade.superdyland.uk
https://poker.superdyland.uk
https://dav.superdyland.uk
```

需要下载校验文件并放到对应域名根目录（本 nginx 已支持）。
