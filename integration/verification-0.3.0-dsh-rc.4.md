# Graph Horses 0.3.0 · DSH 0.3.0-rc.4 验收记录

2026-12-22，Windows x64。使用 [DSH 官方发行版](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4) 的 npm CLI 和 Web，Node 24.22.3、npm 11.19.0、pnpm 11.24.0。每次验收使用独立的临时 profile。完整的试验环境、依赖版本、检查项和证据摘要见[机器可读记录](./verification-0.3.0-dsh-rc.4.json)。

## 交付物

| 项目 | 核验值 |
| --- | --- |
| 归档 | [dsh-plugin-composable-workforce-0.3.0.tgz](../releases/v0.3.0-dsh-rc.4/dsh-plugin-composable-workforce-0.3.0.tgz)，1,347,831 字节，419 个文件 |
| [SHA-256](../releases/v0.3.0-dsh-rc.4/dsh-plugin-composable-workforce-0.3.0.tgz.sha256) | `09f9d0f0864d458d4dd87908f84edd7fe749516bdd58e3c8b755f1a6c92b58f5` |
| 源码构建标签 | `v0.3.0-dsh-rc.4` |
| [分发提交](https://github.com/TigerHour/DSH_Graph-Horses/commit/b1b4e2b1fe54d75160fa9ae866bb33c60d34abf7) | `bundle-v0.3.0-dsh-rc.4`，含编译产物，市场使用完整提交哈希 |
| 兼容目标 | `engines.dsh` 与全部 39 个 DSH 运行时 peer 精确指定 `0.3.0-rc.4`，Node `^24.22.3 \|\| >=26.13.1` |

## 结果

- 版本、官方接口、类型、构建和打包检查通过。`npm test` 共 911 项，全部通过，无跳过、取消或失败。项目和独立 Wiki 锁文件执行 `npm audit` 均返回 0 项告警。
- 复核 9 份固定 Wiki 源文件与 14 个打包依赖的许可。用归档内源码和锁文件从头构建，生成的压缩包与上表逐字节相同。
- 官方安装、API、原生会话及工具、工作流、知识库、交付、普通卸载、重装恢复及完全清理共 17 项通过。完全清理后保留用户交付物与共享凭据。宿主程序目录 43,394 个文件前后摘要相同，SHA-256 为 `1e878690eb1d5d52d206c534032060cda6fbfa04bb7b965be1a61d0207ca6cec`。
- 从 rc.2 的同号旧归档升级到上表归档，校验运行入口确实替换。自定义角色、对象身份、任务历史、配置及原生会话列表均可用。旧归档仍在原路径。
- 浏览器检查通过。员工与会话 9 项，项目工作流 32 项，Wiki 工具栏 8 项，图谱的 WebGL 和降级渲染均通过。原生工具与 PTC 咨询探针通过。模型调用使用本地模拟，未请求外部模型。未测试 Desktop。
- [复评与性能报告](../docs/audits/2026-12-22-dsh-0.3.0-rc.4.md) 记录了快照次数、知识上下文复用、状态接口耗时与失效策略。模型供应商的缓存命中率需在真实请求上另行测量。

## 市场及更新

在 DSH 中启用官方实验性自定义索引，通过官方插件管理器安装、重启、读取中文详情、访问已鉴权 API、移除并重启，核对 API 已撤销，最后移除该测试索引。独立的回环索引模拟更高兼容版本与更高不兼容版本，验证 DSH 只推荐前者。模拟版本未向公网发布。

[Git 市场](../market/README.md) 采用固定提交。刷新时由 DSH 检测可更新版本，安装仍需确认。rc.2 与 rc.4 的插件版本同为 `0.3.0`，请按[升级说明](./README.md) 使用独立安装来源。公共 npm 上架与回环测试分别核对，结果见下方“npm 公共仓库”。

### 公开源码重建

匿名克隆 [main 的交付提交](https://github.com/TigerHour/DSH_Graph-Horses/commit/ba6198f168b536d3e839ff7e151047d2901950ef)，关闭 Git 的自动换行转换，获取分发标签后，分别在项目和 Wiki 目录执行 `npm ci`。`npm run market:check`、`npm run build`、`npm pack` 均通过。输出归档的 SHA-256 与交付物相同，源码工作树干净。

### 公网安装复测

通过不带登录凭据的 HTTPS 请求检查[市场索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json)、图标、归档和校验文件，均返回 HTTP 200，无重定向，内容与验收文件相同。

从该公网索引开始，以下三次测试分别创建全新的 Web profile 和包缓存。每次都在 DSH 中看到中文详情、正确推荐版本和 Git 更新方式，验证真实安装、重启、受保护的状态接口、更新检测、移除、再次重启和移除索引。

| Windows x64 的包管理器 | 安装退出码 | 与归档一致的文件 | 移除退出码 | 移除后 API |
| --- | ---: | ---: | ---: | --- |
| pnpm 11.24.0（npm 分发） | 0 | 419 / 419 | 0 | 已撤销 |
| pnpm 11.29.1（npm 分发） | 0 | 419 / 419 | 0 | 已撤销 |
| pnpm 12.30.1（Windows x64 原生程序） | 0 | 419 / 419 | 0 | 已撤销 |

### npm 公共仓库

[`dsh-plugin-composable-workforce@0.3.0`](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.3.0) 于 2026-12-22 05:10:26 UTC 在公共 npm 发布。发布后确认 `latest` 指向 `0.3.0`。使用独立的无登录配置及全新 npm 缓存运行 `npm pack dsh-plugin-composable-workforce@latest --ignore-scripts`，并从[默认归档地址](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.3.0.tgz) 匿名下载。两份结果均与 GitHub 交付归档逐字节相同，1,347,831 字节，419 个文件。核对了 SHA-256、registry 的 SHA-512、运行时依赖和精确宿主声明。

npm 接收上传后曾显示 `0.0.0-stage`，版本页标注 `0.3.0` 正在自动审核。版本可见后，默认归档地址曾短暂返回缓存的 404。确认默认地址实际可下载并且摘要一致后生成 [npm 市场索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json)，原有 Git 索引保持独立。首次等待超时后仅重新查询和下载，没有重复上传。

### npm 来源的安装与更新识别

使用 npm 无登录配置、独立包缓存及全新 Web profile，先用本地索引验证实际下载，再从 GitHub 公网 `market/npm.json` 进行两次完整安装测试。每次均通过 DSH 官方插件管理器执行。

- 发现页推荐 `dsh-plugin-composable-workforce@0.3.0`，安装目标为公共 npm。第二次公网测试还逐字比对了安装前的中英文详情与验收包内文档。
- 安装和移除退出码均为 0，重启后检查全部 419 个文件，状态接口鉴权可用且返回 `no-store`。DSH 对 npm 来源记录的更新方式为 `registry`。
- 移除后重启，检查索引已显示未安装，原状态接口已撤销。在最后一个步骤单独移除测试索引。
- 现有 Git 订阅仍有效。没有在 npm 发布虚构的更高版本，npm 实测范围为更新来源识别。更高兼容版本的推荐逻辑使用上文所述的隔离 Git 索引验证。

### 发布后复测

使用公共 npm 下载的归档、pnpm 11.29.1 和全新临时 profile 重做完整生命周期测试，17 项全部通过。普通卸载后重装恢复原有数据，完全清理后保留用户交付物和共享凭据。

本轮安装前和完全清理后的宿主目录均有 43,395 个文件，完整摘要相同，SHA-256 为 `e7d2c392acae88ce60eeaa4503437b187d54958dc31106031f7113ca43e150cd`。与首次验收相比，本轮开始前已有一份 `@deepseek-ai/dsh-cua-windows/native/bin/win-x64/dsh-cua-windows.log`。在保留该日志的情况下，另行计算其余 43,394 个文件的摘要，与首次验收一致。

新增 4 项市场发布测试，安装包内容未变。发布后首次全量回归中，`tests/knowledge-library.test.ts` 子进程提前退出，测试器记录 909 项通过和 1 项失败。该文件单独重跑 11 项通过，两项 PDF / DOCX 解析用例另行重复 8 轮共 16 次通过。在同样的 4 路并发下保留 TAP 诊断重跑，915 项通过，0 失败、0 跳过、0 取消。提前退出没有复现，原因尚未确定。

### Windows 移除复测

回环 npm 仓库提供该归档，DSH 识别更新方式为 `registry`，安装后逐一比对 419 个文件。Windows 独立版 pnpm 11.24.0 在部分移除测试中打印完成后异常退出，其中一次退出码为 `3221225477`。当时 profile 依赖、bundle 和安装文件均已移除，但 DSH 返回操作失败。这些运行按失败记录。换用 npm 分发的 pnpm 11.24.0 和新 profile 复测，安装、移除退出码均为 0，重启和索引清理均通过。没有改写 DSH 或用户全局 pnpm。尚未确认异常的根因。

如遇类似报错，请重启相应 profile，检查“已安装”与插件入口。若仍有该插件，可使用已通过上述测试的 pnpm 11.29.1 或 12.30.1，按[官方移除步骤](./README.md)处理。普通移除保留数据，勿手工删除共享目录。

[安装与卸载](./README.md) · [复现、发布与回读](../market/PUBLISH.md) · [第三方许可](./THIRD_PARTY_NOTICES.md)
