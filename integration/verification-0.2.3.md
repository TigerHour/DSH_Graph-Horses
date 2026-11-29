# Graph Horses 0.2.3 归档验收

2026-11-29 在 Windows x64 上使用独立临时 profile，验收官方 npm Web 发行版 DeepSeek Harness `0.2.3-alpha.3`。本次安装、升级、浏览器和卸载测试均使用同一份插件归档。安装包、校验和与检查明细分别见[插件归档](../releases/v0.2.3/dsh-plugin-composable-workforce-0.2.3.tgz)、[SHA-256 文件](../releases/v0.2.3/dsh-plugin-composable-workforce-0.2.3.tgz.sha256)及[机器可读记录](verification-0.2.3.json)。

```text
SHA-256  8b119f4679262e53a445f2b03ad6ba5f75470674e87e14dd061aac075a51ed34
```

验证使用 Node `24.22.3`、npm `11.19.0` 和 Playwright 自带的 Chromium。宿主标签 `dsh-v0.2.3-alpha.3` 对应提交 `841f76d3c51966375ebed9b25512ebce4ac02079`。插件的 DSH peer 和 `engines.dsh` 精确匹配该宿主，Cordis 为 `4.2.0-alpha.2`，Loader 为 `1.2.0-alpha.2`。 [官方发行记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3)

| 验收项 | 结果 |
| --- | --- |
| 从依赖锁安装、版本一致性、类型检查、构建 | 通过，产出服务端、浏览器端和独立 Wiki |
| 自动测试 | 共 890 项，889 通过，0 失败，1 项可选私有数据测试因未提供个人数据而跳过 |
| 实包生命周期 | 15 组检查通过，覆盖官方 CLI 安装、六个岗位和软件团队、模型与能力目录、知识资料、任务交付与验收 |
| 常驻和临时员工对话 | 9 项浏览器检查通过，覆盖原生流式回复、角色切换、附件和解除绑定 |
| 原生项目工作流 | 31 项浏览器检查通过，覆盖团队知识关闭后的任务规划、负责人切换、验收退回、并发对话和草稿保留 |
| 跨版本升级 | 从插件 `0.2.2` 搭配 DSH `0.2.2-rc.1` 升级，自定义岗位、对象标识、历史和 bundle 列表保留，原生会话列表可读 |
| 卸载、重装与完整清理 | 普通卸载移除插件入口并保留状态，重装恢复原有数据。完整清理移除插件专属配置、状态及知识数据，保留用户成果和共享凭据，原生宿主可再次启动 |
| 归档内容 | 405 个文件，共 1,334,206 字节。核对 Wiki 对应源码的 9 个固定哈希、打包依赖的 14 份许可清单，以及宿主补丁、测试夹具、本机路径依赖和凭据排除项 |

官方安装目录及其依赖共 **42,619 个文件**。安装前与卸载清理后的遍历摘要相同。

```text
SHA-256  655a1f080e4510fb4eaac648fbcf8f305da8823746452ffb6040763b83947463
```

WebServer 在分发插件 API 前验证官方浏览器身份。工作流通过 DSH 在接收消息时固定的工具集合执行业务工具，关闭团队知识会移除记忆读写权限。独立测试还覆盖原生和 PTC 注册表的咨询限制及权限恢复。Web 工具的可用性由宿主按实际 Agent 和模型路由决定，单独读取预设时不会产生业务会话。

本次模型请求使用本地确定性适配器。Electron Desktop、其他平台和真实云端模型推理属于本记录覆盖范围之外。宿主会话按 [ADR-004](../docs/decisions/004-session-archive-retention.md) 保留。

## 复现

1. 安装官方 `@deepseek-ai/dsh@0.2.3-alpha.3`，将 `DSH_INSTALLATION_MANIFEST` 指向该安装的 `@deepseek-ai/dsh/package.json`。
2. 在源码目录运行 `npm ci`、`npm run check:version`、`npm run typecheck`、`npm run build` 和 `npm test`。归档通过 `npm pack` 生成。重新构建的安装包应以其实际 SHA-256 标识。
3. 用 `node tests/plugin-lifecycle.mjs <归档绝对路径>` 检查安装和清理。将 `WORKFORCE_UI_ARCHIVE` 指向同一归档，设置 `WORKFORCE_BROWSER_CHANNEL=bundled`，安装 Playwright Chromium 后分别运行 `tests/ui/conversation-employee-official.e2e.mjs` 和 `tests/ui/conversation-workflow-official.e2e.mjs`。
4. 升级测试 `tests/plugin-upgrade-current.mjs` 接受新归档路径，另通过 `DSH_UPGRADE_FROM_MANIFEST` 和 `DSH_UPGRADE_FROM_ARCHIVE` 指定前一版宿主与不可变的旧归档。[安装与卸载说明](README.md)
