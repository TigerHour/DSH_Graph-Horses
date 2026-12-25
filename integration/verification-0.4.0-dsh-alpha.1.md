# Graph Horses 0.4.0 · DSH 0.4.0-alpha.1 验收记录

2026-12-25 在 Windows x64 上使用[官方发行版](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1)验收。按 npm 发布时间选取最新开发版，精确匹配 `0.4.0-alpha.1`。默认 npm 通道仍为 `0.3.0-rc.4`，请在该宿主上使用[上一版](verification-0.3.0-dsh-rc.4.md)。[修正计划](../docs/audits/2026-12-25-dsh-0.4.0-alpha.1.md)记录了复测中发现的问题和修复过程。

## 交付与校验

| 项目 | 结果 |
| --- | --- |
| [安装归档](../releases/v0.4.0-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.0.tgz) | 1,363,967 字节，429 个文件 |
| [SHA-256](../releases/v0.4.0-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.0.tgz.sha256) | `7a76301e0d626d9d4197edcd4880ae0e633c9a5cc10de6341e40edf7448a810c` |
| 环境 | CLI/Web 使用 Node 24.24.0、npm 11.19.0、pnpm 11.29.1。Node 声明为 `^24.22.3 \|\| >=26.13.1` |
| [分发提交](https://github.com/TigerHour/DSH_Graph-Horses/commit/44e7b12721fb78b50c70211e628a382a6402a359) | `bundle-v0.4.0-dsh-alpha.1`。归档内文件逐字节一致，Git 额外提供根锁文件和换行规则 |
| 源码构建标签 | `v0.4.0-dsh-alpha.1` |
| 安装、卸载及许可 | [操作说明](README.md) · [项目许可](../LICENSE) · [第三方许可](THIRD_PARTY_NOTICES.md) · [可机读验收记录](verification-0.4.0-dsh-alpha.1.json) |

## 覆盖范围

- 版本检查、TypeScript 类型检查、构建、打包、发布预演通过。宿主版本和 39 个 DSH 运行时依赖精确对齐，核对 11 个客户端包的公开接口。解包后在空目录安装锁定依赖，重建归档的 SHA-256 相同。主项目和 Wiki 的 npm 依赖审计均为 0 条已知漏洞。
- 自动测试 **931 项通过**，失败、取消、跳过均为 0。包含工作区切换、并发提交、资料归属、解析进程异常退出、清理、重试和最后写入。Web 另有 13 项员工场景、32 项原生工作流和 8 项 Wiki 工具栏检查。两种图谱渲染路径均通过。首次引导验证了中英文、窄屏、键盘、复制受限和单次状态读取。
- 全新官方安装及独立临时 Web profile 通过 19 项生命周期检查。普通卸载后重装保留数据，完整清理移除插件专属状态，用户文件、原生会话、凭据及其他插件不受清理流程影响。宿主原生功能复测通过，43,645 个程序文件前后哈希一致。浏览器测试另用一份官方安装，避免宿主自身写入的诊断日志影响完整文件对比。
- 从 `0.3.0` 和 DSH `0.3.0-rc.4` 的实际发布归档升级，自定义角色、对象标识、任务历史、配置和原生会话列表均通过检查。测试只用隔离的合成数据和离线模型，未调用外部模型。
- Windows x64 [开发通道](https://download.deepseek.com/dsh-desk/feeds/win-x64/develop.yml)安装程序通过数字签名和 SHA-512 检查。使用原版内置 CLI 与 Desktop Host 建立独立 profile，测试安装、重启、接口鉴权、PDF 和 DOCX 解析、清理与卸载后重启。8,032 个程序文件前后哈希一致。安装后连续三次请求关闭，分别在 774、569、527 毫秒收到 `shutdown-complete`。未测试系统菜单、桌面外壳、macOS、Linux 或其他架构。

## 首次使用与性能

在本机 SSD 上用默认模板按优化前、优化后、优化后、优化前的顺序测试。每个版本各用两份新状态，每份再重启两次。下表为知识库引擎的中位数，测量边界为模块的 `start()` 和 `dispose()`，不含 DSH 自身启动。环境负载和磁盘性能会影响结果。

| 场景 | 本轮优化前 | 优化后 |
| --- | ---: | ---: |
| 首次初始化 | 8,084 毫秒 | 5,667.5 毫秒 |
| 已有资料时启动 | 2,391.5 毫秒 | 1,146.5 毫秒 |
| 空闲停止 | 2,156 毫秒 | 4 毫秒 |

同一份 Web 测试数据下，完整状态为 96,619 字节，`@` 菜单仅需 488 字节，候选接口 30 次本机请求的中位数为 2.86 毫秒。空交接列表为 2 字节。这些数据反映本地响应大小与延迟，无法推算线上模型的缓存命中率或费用。

## 插件市场

DSH 根据宿主版本筛选第三方索引。两个索引分别跟随 Git 提交和 npm 版本，用户任选一种即可。DSH 提示更新后，需要用户确认安装。

| 官方宿主 | [npm 索引](../market/npm.json) | [Git 索引](../market/index.json) |
| --- | --- | --- |
| `0.4.0-alpha.1` | `0.4.0` | `0.4.0` |
| `0.3.0-rc.5` | 无兼容版本 | 无兼容版本 |
| `0.3.0-rc.4` | `0.3.0` | `0.3.0` |

发布前通过双索引本地兼容性检查。隔离的 npm 源经过 DSH 原生安装、重启、详情、更新检查、卸载和移除索引测试，429 个文件与归档逐字节一致。两个索引均排除历史占位版本。

2026-12-25 11:37:33 UTC，[npm 0.4.0](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.4.0) 正式可用。本次发布验证了 `latest`、引擎版本、运行时依赖和完整性。匿名下载的[公开归档](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.4.0.tgz) 与交付包逐字节相同。通过 DSH 拉取 Git 分发提交，两个语言的详情、429 个文件、更新来源和卸载均通过。隔离的后续版本模拟验证了 Git 更新提示和不兼容版本过滤。

## 公网安装复测

从 GitHub 匿名克隆 [main 的发布提交](https://github.com/TigerHour/DSH_Graph-Horses/commit/c8932a872fadf8d7668cc9af696058e44ddc20b7)，按锁文件安装依赖并重新构建，所得安装包与 npm 归档的 SHA-256 相同。公开下载的两个索引、图标、包清单、GitHub 安装包及校验文件与仓库内的字节逐一相符。

- 三份官方宿主通过 `pluginMarket/search` 读取两个公网索引，推荐版本与上表完全一致。全部六种组合均排除历史占位版本。旧宿主上的推荐测试只覆盖发现和筛选。
- `0.4.0-alpha.1` 分别使用 [npm 来源](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json) 和 [Git 来源](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json) 走完发现、中英文详情、原生安装、重启、鉴权状态读取、更新来源识别、卸载、重启与移除索引。两次安装都对比了 429 个文件，差异为 0。已安装来源分别为 `registry` 和 `git`。
- 首次请求 GitHub Raw 时两个索引各遇到一次连接超时，使用原地址重新运行后均通过。npm 发布返回受理状态后，首次查询提前结束。后续使用 `verify-npm` 匿名验证成功，全程只提交过一次发布请求。npm 展示页对自动访问返回人机验证，版本确认依据为[公开元数据](https://registry.npmjs.org/dsh-plugin-composable-workforce/0.4.0)、归档下载和原生实装。

## 补充运行环境

[Node.js 26.13.1](https://nodejs.org/en/blog/release/v26.13.1) Windows x64 官方二进制通过 SHA-256 和签名检查。另跑 63 项工作区、候选菜单、知识库、解析器和清理专项测试，全部通过。它们与主测试集有重叠，不计入前述 931 项。 同一发布包在该版本也通过了全部 19 项 Web 生命周期检查，安装、保留数据卸载、重装、完整清理和原生功能均正常。43,645 个宿主程序文件的前后哈希与 Node 24.24.0 验收时一致。
