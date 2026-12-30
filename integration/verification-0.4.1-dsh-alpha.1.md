# Graph Horses 0.4.1 · DSH 0.4.1-alpha.1 验收记录

2026-12-30，Windows x64。本次使用 [DSH 官方开发版](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1) 和独立临时 profile。核对时 npm 的 `latest` 与 `next` 均为 `0.4.0-rc.2`，本插件只适用于 `0.4.1-alpha.1`。旧宿主 `0.4.0-alpha.1` 仍使用[上一份归档](verification-0.4.0-dsh-alpha.1.md)。

| 交付项 | 核对值 |
| --- | --- |
| [仓库安装包](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz) | 1,370,806 字节，429 个文件 |
| [SHA-256](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz.sha256) | `feb22a3f6d7cbdf94056f496ad0f2f4009e4dd545597ae53a15c8f26fa5e1a5f` |
| 构建标识 | `v0.4.1-dsh-alpha.1` |
| [Git 分发标签](https://github.com/TigerHour/DSH_Graph-Horses/tree/bundle-v0.4.1-dsh-alpha.1) | `bundle-v0.4.1-dsh-alpha.1` 对应 `f5ff8b5d6bd2135e2e90f3d49cf9f990042c5ae1` |
| [机读记录](verification-0.4.1-dsh-alpha.1.json) | 归档摘要、宿主和依赖、生命周期、升级、浏览器及市场结果 |
| 官方实现 | [c66d0951286d8351e85186dc50d660ae2703ba4c](https://github.com/deepseek-ai/deepseek-harness/commit/c66d0951286d8351e85186dc50d660ae2703ba4c) |
| Web 环境 | Node 24.24.0、npm 11.19.0、pnpm 11.29.1。Node 声明为 `^24.22.3 \|\| >=26.13.1` |
| 配套说明 | [安装、升级和两种卸载方式](README.md) · [更新记录](../CHANGELOG.md) · [迁移核对](../docs/audits/2026-12-30-dsh-0.4.1-alpha.1.md) · [许可](../LICENSES.md) · [第三方声明](THIRD_PARTY_NOTICES.md) |

## 接口与构建

官方 `@deepseek-ai/dsh@0.4.1-alpha.1` 通过 npm 安装。核对 41 个 DSH 运行时 peer、Cordis 4.3.1-alpha.1、加载器 1.3.1-alpha.1 和 12 个客户端包。工作流上下文的消息来源类型改为扩展公开的 `@deepseek-ai/dsh-llm/types`。输入来源、菜单、预设、工具和 MCP 目录的公开依据与释放方式见[接入清单](README.md)。

使用 LF 源文件与锁定依赖执行 `npm run check:version`、`npm run typecheck`、`npm run build` 和 `npm pack`。预验时发现依赖目录链接会让 esbuild 将开发目录名称写入两个 Wiki 文件的注释，已舍弃该预验包。交付包使用独立安装的依赖，未链接开发目录。

在另一空目录解包，先执行 `node scripts/check-version-alignment.mjs` 检查随包元数据，再将 `build-support/dependencies.lock.json` 复制为根 `package-lock.json`。根目录和 `third_party/llm-wiki` 分别执行 `npm ci --offline`，重新构建并打包。两份归档的 SHA-256 一致。打包时先做 npm 发布预演，正式发布结果见下文。核对归档白名单、9 份固定来源文件以及构建物和对应源码各 14 项依赖许可。没有打入宿主、源码补丁、配置数据、密钥或测试夹具。

## Windows Web 与跨版本升级

使用独立的官方 npm 安装和临时 `DSH_HOME`。设置 `DSH_INSTALLATION_MANIFEST` 指向其 CLI 包清单，执行 `node tests/plugin-lifecycle.mjs <归档>`，19 项全部通过。

- 在原生鉴权下读取岗位、团队、工作流、技能、工具和模型目录，验证交接、任务、资料解析、成果、评审与 Wiki 引擎。目录查询不会创建员工任务。
- 普通卸载后插件接口消失，宿主原生功能可用。重启不会自动装回。重装后核对配置、对象标识、项目记忆、工作流快照、历史记录和知识库文件。
- 通过随包清理命令移除专属数据和配置，保留合成的用户成果和共享凭据，原生宿主可再次启动。44,339 个程序文件的前后汇总 SHA-256 均为 `b8b1357cd7127c0720d52d0ae242dc75ada3ff2cd51ff3db799555bf12f331c1`。

将 `DSH_UPGRADE_FROM_MANIFEST` 指向官方 `0.4.0-alpha.1` 包清单，执行 `node tests/plugin-upgrade-current.mjs <归档>`。从[上次验收的 0.4.0 安装包](verification-0.4.0-dsh-alpha.1.md) 原地升级临时 profile。安装时未改写已有状态。新宿主启动后，自定义岗位与职责、对象标识、任务历史和 bundle 配置保留，原生会话列表可用。

## 自动化与浏览器

在独立重建目录补入仓库测试和配套脚本，执行 `npm test`。941 项通过，失败、取消、跳过及待办均为 0。包含预设别名、自动审查服务不可用、程序化工具名称冲突、连接器状态筛选、异步交接释放和版本锁回归。

设置 `WORKFORCE_UI_ARCHIVE` 指向同一归档，使用官方 Web 服务、独立 Chromium 145 上下文和离线模型。员工场景 13 项通过，覆盖默认 Chat、常驻员工、临时引用、切换会话、首屏恢复和双语引导。工作流场景 32 项通过，包含语言切换、项目与会话归属、权限切换、步骤导航、模型路由、交付评审和旧会话交接。智能体模式下检查 `run_code` 和当前生效的工具声明，实际调用 `worker_plan_task` 保存草稿，并核对退出工作流后撤销该绑定。

`node tests/ui/employee-settings.e2e.mjs` 的 78 项检查通过，覆盖岗位与团队的保存和归档、MCP 连接器目录、知识编译、图谱与证据阅读、两种主题及进程退出。测试按实际岗位清单核对初始员工，分别检查宽屏和窄屏的归档开关布局，并检查知识整理用量记录。

已知显示限制：在 1512 × 440 的窗口首次打开员工设置时，“快速上手”展开会使图谱区域只剩约 9 像素。收起该引导后实测为 135 像素，图谱工具栏和节点检查均通过。860 像素宽的测试不需要收起引导。

## 市场与分发

- 用 `node scripts/market-bundle.mjs <归档>` 创建独立分发提交，验证归档内容与 Git 树一致，Git 另含根锁与换行规则。运行 `npm run market:refresh` 和 `npm run market:check`，Git 索引保留两版历史条目。推送分发标签后，使用本地索引从 GitHub 实装固定提交。7 项检查通过，覆盖中英文详情、429 个安装文件、更新来源识别、模拟后续兼容版本和卸载。
- 对 Git 和 npm 两种格式各生成一份临时预览。官方 `pluginMarket/search` 在 `0.4.1-alpha.1` 只推荐插件 `0.4.1`，在 `0.4.0-alpha.1` 只推荐 `0.4.0`。
- 设置 `WORKFORCE_MARKET_ARCHIVE` 运行 `node tests/plugin-market.mjs`。使用回环测试仓库通过官方插件管理器安装，验证 429 个文件、详情、重启、鉴权、更新来源、卸载和移除索引。公开 npm 索引仅在注册表归档校验通过后更新。

2026-12-30 02:06:21 UTC，[npm 0.4.1](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.4.1) 已公开。一次上传后等待注册表返回正式版本，核对 [`latest` 与发布时间](https://registry.npmjs.org/dsh-plugin-composable-workforce)、完整宿主版本、Node 声明、运行时 peer 及可选依赖声明。匿名下载的 [npm 归档](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.4.1.tgz) 与验收包逐字节一致，SHA-512 和 SHA-256 均匹配。随后生成 [npm 索引](../market/npm.json)，保留历史版本，并通过 `npm run market:check` 核对两个来源。

## 公网安装复测

[源码标签 `v0.4.1-dsh-alpha.1`](https://github.com/TigerHour/DSH_Graph-Horses/tree/v0.4.1-dsh-alpha.1) 指向 [`41caf74`](https://github.com/TigerHour/DSH_Graph-Horses/commit/41caf742e2d15cb70357fc21a6aa5411b04a76b3)。匿名克隆该标签，保留 LF 换行，在根目录和 Wiki 目录使用锁文件离线安装依赖。重新构建、打包后得到相同的 SHA-256。归档内说明保留构建时的状态，后续发布记录和安装说明更新在 `main`。

[两个索引同步后](https://github.com/TigerHour/DSH_Graph-Horses/commit/29ac2d976d4a9d8d24830dcbfb22ff87d12b0944)，从 GitHub Raw 匿名读取 Git 与 npm 索引、图标、包清单、安装包和校验文件。6 个文件与仓库逐字节一致。npm 索引 SHA-256 为 `c89e4f51c87f82177e06c25194bea5eb7024fdb749e66bd9c471d72246906076`。

| 官方宿主 | [npm 索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json) | [Git 索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json) |
| --- | --- | --- |
| `0.4.1-alpha.1` | 仅推荐 `0.4.1` | 仅推荐 `0.4.1` |
| `0.4.0-alpha.1` | 仅推荐 `0.4.0` | 仅推荐 `0.4.0` |

使用官方 DSH `0.4.1-alpha.1` 的独立 Web profile 分别通过两个公网索引发现和安装插件。中英文详情与验收归档一致。两次安装各对比 429 个文件，差异均为 0。重启、鉴权、更新来源识别、卸载、再次重启和移除索引均通过。npm 来源识别为 `registry`，Git 来源识别为 `git`。Git 的后续兼容版本提示仅在本地模拟。旧宿主的公网复测只检查发现与推荐结果。

## Windows Desktop Host

[开发通道](https://download.deepseek.com/dsh-desk/feeds/win-x64/develop.yml) 的 [Windows x64 安装程序](https://download.deepseek.com/dsh-desk/bin/win-x64/develop/deepseek-harness-0.4.1-alpha.1-win-x64.exe) 通过 SHA-512 和 Authenticode 校验。使用原装程序、内置 `dsh.cmd`、Node 24.22.3 和 pnpm 11.28.5，通过官方初始化接口为 Desktop Host 建立独立 profile。

| 启动阶段 | 纯宿主 | 安装 | 重启 | 保留数据卸载 | 重装 | 完整清理 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 插件状态接口 HTTP 状态 | 404 | 200 | 200 | 404 | 200 | 404 |

安装的 429 个文件与归档逐字节一致。已安装时无凭据请求均返回 401，交接和能力目录均返回 200。核对 6 个岗位、1 个工作流和 PDF、DOCX 文本提取。普通卸载后重装保留状态，完整清理移除专属状态和知识库。六次均收到 `shutdown-complete`，进程退出码为 0。8,034 个程序文件在测试前后的 SHA-256 汇总均为 `7982e56574cfda048b35c4e6707fd5762d44e1cef43c233759564396779241dc`。

## 范围

所有安装测试均使用隔离环境，未修改用户的 Harness 或日常 profile。未测试桌面外壳、系统菜单、外部模型服务、macOS、Linux 或其他架构。
