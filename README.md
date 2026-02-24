# 🔒 Playwright Browser Sandbox

一个基于 Docker 的隔离浏览器环境，使用 Microsoft Playwright 提供自动化 Chrome、Firefox 和 WebKit 浏览器能力。

[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://www.docker.com/)
[![Playwright](https://img.shields.io/badge/Playwright-1.50.1-green)](https://playwright.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

## ✨ 特性

- 🚀 **开箱即用** - 一键启动完整的浏览器自动化环境
- 🔒 **完全隔离** - Docker 容器化，不影响宿主机
- 🌐 **多浏览器支持** - Chrome、Firefox、WebKit
- 🖥️ **可视化调试** - 支持 VNC 远程桌面查看浏览器操作
- 📸 **自动截图** - 轻松保存页面截图
- 🌍 **全球访问** - 容器内可访问任意国际网站

## 🚀 快速开始

### 前置要求

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### 1. 克隆项目

```bash
git clone https://github.com/yourusername/playwright-browser-sandbox.git
cd playwright-browser-sandbox
```

### 2. 启动沙箱

```bash
docker-compose up -d
```

### 3. 验证安装

```bash
# 运行测试脚本
docker exec browser-sandbox bash -c "cd /home/pwuser && npm install playwright@1.50.1"
docker exec browser-sandbox bash -c "DISPLAY=:99 node /home/pwuser/scripts/test-google.js"
```

## 📂 项目结构

```
playwright-browser-sandbox/
├── docker-compose.yml      # Docker Compose 配置
├── scripts/                # 浏览器自动化脚本
│   ├── test-google.js      # Google 访问测试
│   ├── test-baidu.js       # 百度访问测试
│   └── example.js          # 基础示例
├── screenshots/            # 截图保存目录
├── downloads/              # 下载文件目录
└── README.md               # 本文档
```

## 🎯 使用示例

### 访问网站并截图

```javascript
const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.goto('https://www.google.com');
    
    // 截图
    await page.screenshot({ 
        path: '/home/pwuser/screenshots/google.png',
        fullPage: true 
    });
    
    await browser.close();
})();
```

### 运行脚本

```bash
# 在容器内执行脚本
docker exec browser-sandbox bash -c "DISPLAY=:99 node /home/pwuser/scripts/your-script.js"

# 进入容器交互式环境
docker exec -it browser-sandbox bash
cd /home/pwuser
DISPLAY=:99 node scripts/test-google.js
```

## 🖥️ 远程桌面访问

### 使用 VNC 客户端

- **地址**: `localhost:5900`
- **密码**: `secret` (默认无密码，如需设置请修改 docker-compose)

### 推荐 VNC 客户端

- **Windows**: [TightVNC](https://www.tightvnc.com/), [RealVNC](https://www.realvnc.com/)
- **macOS**: [VNC Viewer](https://www.realvnc.com/en/connect/download/viewer/)
- **Linux**: Remmina, TigerVNC

## 📡 端口说明

| 端口 | 服务 | 描述 |
|------|------|------|
| 9323 | Playwright Inspector | 浏览器自动化调试界面 |
| 5900 | VNC Server | 远程桌面连接 |

## 🛠️ 常用命令

```bash
# 启动沙箱
docker-compose up -d

# 停止沙箱
docker-compose down

# 查看日志
docker-compose logs -f

# 重启沙箱
docker-compose restart

# 进入容器
docker exec -it browser-sandbox bash

# 查看运行中的浏览器
docker ps
```

## 🔧 故障排除

### 问题: 无法启动 Xvfb

**解决**: 确保容器内有足够的权限，或在宿主机安装 X11:
```bash
# Linux
sudo apt-get install xvfb

# macOS (使用 XQuartz)
brew install --cask xquartz
```

### 问题: 浏览器无法连接

**解决**: 检查 DISPLAY 环境变量是否正确设置:
```bash
docker exec browser-sandbox echo $DISPLAY
# 应该输出 :99
```

### 问题: 截图保存失败

**解决**: 确保目录权限正确:
```bash
docker exec browser-sandbox ls -la /home/pwuser/screenshots/
```

## 📚 进阶用法

### 自定义浏览器参数

```javascript
const browser = await chromium.launch({
    headless: true,
    args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--single-process', // 可选，减少资源占用
        '--disable-extensions'
    ]
});
```

### 使用代理

```javascript
const browser = await chromium.launch({
    proxy: {
        server: 'http://proxy-server:8080',
        username: 'user',
        password: 'pass'
    }
});
```

## 📝 注意事项

1. **安全性**: 此沙箱用于开发和测试，生产环境请加强安全配置
2. **资源占用**: 浏览器容器需要至少 2GB 内存
3. **网络**: 容器默认可以访问外网，如需限制请配置 Docker 网络
4. **数据持久化**: `screenshots/` 和 `downloads/` 目录会挂载到宿主机

## 🤝 贡献

欢迎提交 Issue 和 PR！

## 📄 许可证

[MIT License](LICENSE)

## 🔗 相关链接

- [Playwright 官方文档](https://playwright.dev/)
- [Playwright Docker 镜像](https://hub.docker.com/_/microsoft-playwright)
- [Docker Compose 文档](https://docs.docker.com/compose/)

---

Made with ❤️ by OpenClaw
