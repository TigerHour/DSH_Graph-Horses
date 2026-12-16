# Graph Horses 0.3.0 归档验收（2026-12-16，DSH 0.3.0-rc.2）

版本规则切换前也有一份编号为 `0.3.0` 的[历史记录](#legacy-20261018)。两份构建适用的宿主不同，请按日期、宿主版本和 SHA-256 核对。新版安装请使用下方 `releases/v0.3.0` 中的归档。

2026-12-16 用 Windows x64、Node `24.22.3`、npm `11.19.0` 和 Playwright `1.58.2` 自带的 Chromium 1208 验收。目标为[官方 DSH 0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2) 的 npm Web 发行版，对应提交 `3c8592f5417a5cb74e52832ac656260f3a3b58ee`。此次所有安装、升级、浏览器和卸载结果均绑定下列归档。

[插件归档](../releases/v0.3.0/dsh-plugin-composable-workforce-0.3.0.tgz) · [SHA-256](../releases/v0.3.0/dsh-plugin-composable-workforce-0.3.0.tgz.sha256) · [机器可读记录](verification-0.3.0.json) · [复现问题、修正顺序和前后对照](../docs/audits/2026-12-16-dsh-0.3.0.md)

```text
ee6b4279787534821aa1ba9b08ecc58aba5bc5e35b73e5600574c69a24034dbc  dsh-plugin-composable-workforce-0.3.0.tgz
```

## 验收结果

| 范围 | 结果 |
| --- | --- |
| 依赖、类型和构建 | 从锁文件安装，版本校验、类型检查、服务端、浏览器端和独立 Wiki 构建均通过。39 个 DSH 运行时 peer 精确匹配 `0.3.0-rc.2`，另有 Cordis `4.2.1` 及 Loader `1.2.1`。 |
| 自动测试 | 共 897 项，896 项通过，0 失败，0 取消。1 项可选的完整私有数据副本用例因未提供个人数据跳过。 |
| 原版 Web 生命周期 | 16 项通过。独立临时 profile 经官方 CLI 安装，验证模型及工具目录、软件岗位与技能、知识库和业务交付。普通卸载后原生宿主可用，重装恢复原数据，最终清理保留共享及用户数据。 |
| 跨版本升级 | 使用[上版归档](verification-0.2.3.md)和官方 DSH `0.2.3-alpha.3` 写入自定义岗位，切换新宿主后在同一 profile 安装本包。3 项通过，安装未改写状态文件，启动保留原岗位配置、对象标识与 bundle 列表，原生会话列表 RPC 可用。 |
| 浏览器 | 常驻员工 9 项、对话工作流 31 项通过，两个场景均无页面异常。工作流覆盖两种语言、两种主题和多种宽度，以及刷新、交付与审核。 |
| 工具执行 | 使用本地模型适配器，原生与 PTC 都通过。轻咨询轮次不会执行工具。PTC 仍可能展示 `run_code`，已验证历史及新调用均被拒绝。 |
| 归档检查 | 共 406 个文件，1,338,539 字节。无宿主补丁、依赖安装目录、测试夹具或本机路径依赖。核对了 9 个固定 Wiki 源文件和两份各 14 项的依赖许可清单。 |
| 独立重建 | 另建空目录，解包时排除整个 `lib`。从随包依赖锁安装并重新构建打包，新归档 SHA-256 与本页归档一致。 |

官方 npm 安装目录中包含依赖在内的 43,320 个文件，安装前和完全清理后的总 SHA-256 均为 `3634448df460712cb43d5f813801ebeec00ea4dff8bee15a8b313c99394a786a`。临时 profile 用于测试，未改动用户当前 profile。原生持久会话按 [ADR-004](../docs/decisions/004-session-archive-retention.md) 保留。

在本机带认证的回环连接中，状态接口响应体 96,619 字节，串行 30 次的 P95 为 12.1 ms，8 路并发 80 次的 P95 为 46.4 ms。测量使用临时样本，不含模型推理。数据只描述本次运行。

## 复现与范围

1. 独立安装 `@deepseek-ai/dsh@0.3.0-rc.2`，让 `DSH_INSTALLATION_MANIFEST` 指向官方安装的 `@deepseek-ai/dsh/package.json`。在源码目录和 `third_party/llm-wiki` 各运行一次 `npm ci`。在根目录依次执行 `npm run check:version`、`npm run typecheck`、`npm run build`。
2. 运行 `node --import tsx --test --test-concurrency=4 --test-reporter=tap tests/*.test.ts` 和 `node --import tsx tests/native-consultation-api-probe.mjs`。执行 `npm pack` 并记录生成文件的 SHA-256。仅使用归档重建的步骤见[集成说明](README.md#从归档复现构建)。
3. 对实际归档运行 `node tests/plugin-lifecycle.mjs <归档绝对路径>`。将 `DSH_UPGRADE_FROM_MANIFEST` 和 `DSH_UPGRADE_FROM_ARCHIVE` 指向上版宿主清单和旧归档，执行 `node tests/plugin-upgrade-current.mjs <新归档绝对路径>`。
4. 安装 Playwright Chromium。设置 `WORKFORCE_BROWSER_CHANNEL=bundled` 及 `WORKFORCE_UI_ARCHIVE=<同一归档绝对路径>`，用 Node 分别运行 `tests/ui/conversation-employee-official.e2e.mjs` 与 `tests/ui/conversation-workflow-official.e2e.mjs`。

本次验证限于 Windows x64 官方 npm Web 版及本地确定性模型。未验证 Electron Desktop、其他操作系统、真实远端执行主机或外部模型推理。非本地主机的文件隔离用例依据公开的 `ToolExecution.host` 契约构造。

---

<a id="legacy-20261018"></a>

> 以下为 2026-10-18 原始记录，仅适用于 DSH `0.2.1-alpha.2`，归档哈希以 `aa32bfb9` 开头。

# 0.3.0 官方发行版归档验收

日期：2026-10-18（Asia/Shanghai）。本记录绑定最终归档，不沿用历史补丁宿主结果。

- 归档：`dsh-plugin-composable-workforce-0.3.0.tgz`
- SHA-256：`aa32bfb918790faeff474575d6dd00c412859e97e42106f929ce17aa124452c1`
- 归档大小：130710 字节；66 个文件。
- 宿主：从 npm 独立安装的官方 `@deepseek-ai/dsh@0.2.1-alpha.2`；没有修改源码、构建物或内置插件。
- 隔离：独立临时 `DSH_HOME`、web profile、随机端口；不会操作用户现有 3081 profile。
- 命令：`node tests/plugin-lifecycle.mjs /absolute/artifacts/dsh-plugin-composable-workforce-0.3.0.tgz`
- 机器记录：[0.3.0-report.json](../artifacts/lifecycle/0.3.0-report.json)，校验文件：[SHA256SUMS](../artifacts/SHA256SUMS)。

## 已通过

1. 官方 CLI 从真实归档安装到临时 profile，安装对象不是源码链接。
2. 创建项目实例、员工、项目记忆和项目工作流；本地不存在的模型适配器产生可保留的失败记录，不向外部模型发送请求。
3. 普通官方 remove 撤销插件 bundle；重启后插件 API 消失，宿主原生页面正常，业务状态文件逐字节保留。启动脚本不会自行重新安装。
4. 重新安装同一归档恢复相同模板、员工 ID、权限、记忆、冻结工作流及失败记录，没有重复实例或自动重放任务。
5. 执行归档随附的 `scripts/plugin.mjs purge`：先走官方 CLI remove，再移除专属 profile 配置与默认状态文件；用户交付文件及宿主共享凭据保留。清理后宿主原生页面正常启动。
6. npm 包白名单核对没有宿主源码补丁、source map、源码、测试、本机数据、用户数据或宿主构建物。
7. 官方安装树含依赖的 28401 个文件，安装、卸载、重装与清理前后总 SHA-256 相同：`401e9ede24e8fd0e73b8708f78de471b77a4e475b772c3d03b5cda65cd28f003`。

## 清理安全边界

针对性测试另验证了：预览只读、CLI 尚未 remove 时不删数据、自定义 statePath 需要完全匹配的显式归属声明、其他 profile 共享状态拒绝删除、非插件格式/符号链接/硬链接/过期计划拒绝删除、保留其他插件配置及其嵌套业务内容、不删除依附本插件 id 的其他插入配置。

原生员工会话作为宿主共享历史保留；本验收不声称抹除宿主历史痕迹，也不手工修改共享 session/credentials 存储。自建服务和日志清理由显式 `--service-root` 定位，临时目录测试覆盖其专属日志删除；本次生命周期没有创建或移除真实用户的 launchd 服务。

本记录覆盖归档生命周期与状态保留，不代表已调用真实模型、第三方业务系统或所有操作系统。领域与运行测试共 118 项通过（由主流程执行）；UI 交互、导入导出及领域约束见相应测试与浏览器验收资料。最后一次构建包含窄主面板容器布局修复，本次归档已重新执行全部上述生命周期验收。后续若随包文件改变，必须重新打包并绑定新哈希重新验收。
