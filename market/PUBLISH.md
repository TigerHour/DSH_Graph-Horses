# 发布与复核

市场源使用 DSH 官方[格式 1](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.1-alpha.1/docs/user/guide/plugin-market.zh.md)。发布工具只在本仓库运行。它不向任何用户 profile 写入索引，也没有常驻更新进程。每个来源保留自己的升级路径。

## 1. 准备同一份归档

按 [ADR-003](../docs/decisions/003-host-aligned-versioning.md) 确认宿主、插件版本和独立构建标签。在 Windows 上复现归档时，用 `git clone -c core.autocrlf=false` 保持源码的 LF 换行。使用官方发行版的 `package.json` 设置 `DSH_INSTALLATION_MANIFEST`，安装项目和 Wiki 的锁定依赖，在仓库根目录执行以下命令。

```sh
npm run check:version
npm run typecheck
npm test
npm run build
mkdir -p artifacts
npm pack --pack-destination artifacts
```

将通过验收的归档与 `.tgz.sha256` 存入 `releases/v<构建标识>/`。本次标识为 `0.4.1-dsh-alpha.1`。本地验收与外部发布分开执行。尚未发布的 npm 版本不得写入公开索引。校验文件每行使用小写 SHA-256、两个空格和文件名。旧构建和标签保持不变。

## 2. 核对安装物

使用同一份归档完成下列检查。每个需要宿主的测试都使用独立的临时目录和 profile。

| 命令 | 范围 |
| --- | --- |
| `node tests/plugin-lifecycle.mjs <归档>` | 普通卸载、重装、完全清理和官方程序目录摘要 |
| `node tests/plugin-upgrade-current.mjs <归档>` | 将 `DSH_UPGRADE_FROM_MANIFEST` 指向官方 `0.4.0-alpha.1`。默认从上次验收记录定位 `0.4.0` 归档，也可用 `DSH_UPGRADE_FROM_ARCHIVE` 指定同哈希副本 |
| `node tests/ui/conversation-employee-official.e2e.mjs` | `WORKFORCE_UI_ARCHIVE` 指向相同归档，测试员工和对话 |
| `node tests/ui/conversation-workflow-official.e2e.mjs` | 同一归档的项目工作流。设置 `WORKFORCE_LOCALE_UI=1` 可增加语言切换 |
| `npm run test:market` | 设置 `WORKFORCE_MARKET_ARCHIVE`，使用回环测试仓库验证该归档的安装与移除，不会发布到公共 npm |

从归档内源码和锁独立重建并核对哈希。在 [验收记录](../integration/verification-0.4.1-dsh-alpha.1.json) 中登记实际检查结果。公开记录不要包含本地绝对路径、密钥、浏览器登录链接或模型凭据。

## 3. 生成固定 Git 来源

```sh
node scripts/market-bundle.mjs releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz
```

此命令通过临时 Git 索引创建仅供分发的提交，返回 `commit` 和 `publishTimestamp`，不切换分支、不更新引用、不推送。分发树由归档内容、从随包锁还原的 `package-lock.json` 及固定字节的 `.gitattributes` 构成。Git 安装无需构建 Harness。

将输出写入本次验收记录的 `market` 字段，用全新标签 `bundle-v0.4.1-dsh-alpha.1` 保留该提交。`npm run market:refresh` 会根据验收记录、包内中英文元数据和历史索引生成 `index.json` 及图标，使用 DSH 官方解析器检查推荐顺序、来源与安装参数。`npm run market:check` 校验 Git 索引与构建身份。若本次验收记录已包含 `market.npm`，还会离线核对 npm 索引摘要、发布时间、registry 和安装包身份。校验需要本次分发提交，浅克隆须先获取对应标签。

先发布已验收的分发标签，再以本地索引运行 `npm run test:market`。该检查通过官方市场和插件管理器安装固定提交，重启并验证更新方式，在仅回环可见的临时索引中模拟后续可用版本，最后移除插件与索引。

## 4. npm 和远端 main

公共 npm 需要发布者登录及所需的二次验证。在已验收的源码工作区运行 `npm run release:npm`。该命令核对包版本、宿主、摘要、Git 分发树与验收结果，刷新 Git 索引，并只将已验收的 `.tgz` 以公开 `latest` 发布。随后回读 npm 元数据和归档，校验 SHA-512 与 SHA-256，成功后自动生成 `market/npm.json`。已存在的相同版本只做完整性核对，字节不同则停止。若版本页显示 `Validating`，说明 npm 仍在自动审核。新包可能暂时只显示 `0.0.0-stage`，不要把它写入市场索引。工具上传一次后等待目标版本公开，累计轮询间隔最多 10 分钟。若版本已可见而默认下载地址仍缓存旧的 404，再等待最多 6 分钟的轮询间隔。只有该地址实际返回验收包才更新索引。其他 HTTP 错误或字节不一致会立即停止。

如果上传后网络中断或等待超时，使用下面的命令继续查询。它只读取公网上的元数据和安装包，校验通过后更新本地索引，绝不会再次上传。若 npm 要求维护者审批，可用 `npm stage list dsh-plugin-composable-workforce` 区分待审批条目与自动审核。

```sh
node scripts/market.mjs verify-npm
```

将发布元数据、归档摘要和 `market/npm.json` 的 SHA-256 记入本次验收记录的 `market.npm`，再运行 `npm run market:check`。

将本次更新的索引、校验文件和验收记录随源码提交至 `main`，使用独立的 `v0.4.1-dsh-alpha.1` 源码标签。发布后设置 `WORKFORCE_MARKET_URL` 为公网索引地址，再运行 `npm run test:market`。检查 npm 来源时还要将 `WORKFORCE_MARKET_FILE` 设为 `market/npm.json`。公网测试会在安装前检查发现页的中英文详情是否与验收归档一致。不要同时设置 `WORKFORCE_MARKET_ARCHIVE`。

后续兼容版本随发布命令更新对应的索引。DSH 默认缓存成功读取的索引 10 分钟，手动刷新会重新获取。用户确认后由 DSH 下载安装，插件自身不会在后台改写宿主或 profile。
