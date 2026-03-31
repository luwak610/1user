# 微信-Codex Bridge 使用说明

## 作用

把微信里的 `ClawBot` 入口桥接到 `Codex`，让你能在微信里直接给 `Codex` 发消息。

## 已准备好的脚本

- `scripts/start_wechat_codex_bridge.sh`
- `scripts/start_wechat_codex_bridge_daemon.sh`

## 前台首次登录

```bash
cd /mnt/h/demo-project
bash scripts/start_wechat_codex_bridge.sh
```

## 后台运行

```bash
cd /mnt/h/demo-project
bash scripts/start_wechat_codex_bridge_daemon.sh
```

## 查看状态

```bash
npx -y wechat-acp status
```

## 停止

```bash
npx -y wechat-acp stop
```

## 首次联调建议

微信里先发这三条：

1. `pwd`
2. `列出当前目录文件`
3. `读取 README.md，如果存在`
