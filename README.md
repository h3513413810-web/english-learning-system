# 英语学习系统 v1.3.8 · Render 版

单个 Node Web Service（零依赖）：`server.js` 托管 `public/` 静态文件，并提供同源高清语音代理 `/api/tts`（Google 女声 / RV 女声 / RV 男声竞速 + 男声备用源，只用高清源，支持 Range 206）。精简版未含离线神经大模型，优质人声听过后缓存在手机可断网重播。

## 部署（GitHub → Render，免费）
1. 把本文件夹（`render-app/` 里的全部内容）推到一个 GitHub 仓库根目录（仓库可私有；Render 授权访问即可）。
2. Render 控制台 → New → Blueprint，选该仓库，会自动读 `render.yaml`（free 计划、新加坡区、健康检查 `/healthz`）；或 New → Web Service 手动填：Runtime Node，Build `npm install --omit=dev`，Start `npm start`，Plan Free。
3. 部署后验证：打开 `https://<服务名>.onrender.com/version.json` 应为 `appVersion 1.3.8`；`/api/tts?q=hello` 应返回音频。
4. 进度搬家：旧站管理页导出备份 JSON，新站管理页导入。

## 注意
- Render 免费 Web Service 闲置约 15 分钟会休眠，下次打开冷启动约几十秒，属正常；页面打开后语音预热会自动唤醒。
- 大陆直连 `*.onrender.com` 不保证可用，按约定挂 VPN 使用。
- 无需任何环境变量/密钥；`PORT` 由 Render 自动注入。
- 本地运行：`npm start`（默认端口 10000，可用 `PORT=3000 npm start`）。
