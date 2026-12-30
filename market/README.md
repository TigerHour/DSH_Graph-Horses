<img src="./icon.svg" width="68" height="68" alt="Graph Horses">

# Graph Horses · DSH 插件市场

由 [TigerHour](https://github.com/TigerHour) 维护的第三方索引，使用 DSH 官方格式 1。

**DSH `0.4.1-alpha.1`** 请使用[Git 索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json)或[插件 `0.4.1` 本地归档](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz)，核对[校验和](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz.sha256)和[验收记录](../integration/verification-0.4.1-dsh-alpha.1.md)。npm 索引保留已发布的旧版本。

**在 DSH 中选择一个订阅地址**

通过 npm 安装先前发布的版本。发布时会从公共仓库重新下载并核对归档，验证通过后才更新此索引。

```text
https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json
```

通过 Git 固定提交安装 `0.4.1`，已订阅该地址的用户可继续使用。

```text
https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json
```

1. 在 **插件 → 实验性插件** 开启 **自定义插件索引**。
2. 在 **发现 → 添加索引源** 中粘贴所选的完整地址。
3. 搜索 **Graph Horses**。核对来源、版本和宿主要求后确认安装。按提示重启当前 profile 并刷新页面。

## Graph Horses 数字员工

为项目配置岗位、团队、知识库与工作流，在原生对话中分派任务并验收交付物。

| 插件 | 适用宿主 | Node.js | 安装来源 |
| --- | --- | --- | --- |
| [`dsh-plugin-composable-workforce`](../integration/verification-0.4.1-dsh-alpha.1.md) `0.4.1` | `0.4.1-alpha.1` | `^24.22.3 \|\| >=26.13.1` | [Git 固定提交](https://github.com/TigerHour/DSH_Graph-Horses/commit/f5ff8b5d6bd2135e2e90f3d49cf9f990042c5ae1) |
| [`dsh-plugin-composable-workforce`](../integration/verification-0.4.0-dsh-alpha.1.md) `0.4.0` | `0.4.0-alpha.1` | `^24.22.3 \|\| >=26.13.1` | [npm 公开版](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.4.0) 或本仓库固定 Git 提交 |
| [`dsh-plugin-composable-workforce`](../integration/verification-0.3.0-dsh-rc.4.md) `0.3.0` | `0.3.0-rc.4` | `^24.22.3 \|\| >=26.13.1` | [npm 公开版](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.3.0) 或本仓库固定 Git 提交 |

[npm 索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json) · [Git 索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json) · [下载 0.4.1](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz) · [SHA-256](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz.sha256) · [验收记录](../integration/verification-0.4.1-dsh-alpha.1.md) · [安装与卸载](../integration/README.md)

## 版本更新

- **从 Git 索引安装**。发布时根据验收记录生成索引。DSH 读取或刷新时，会识别同一 Git 仓库目录中更高、兼容的插件版本。索引有缓存，用“刷新”可立即重取。安装更新需用户确认。
- **从 npm 索引安装**。DSH 通过 npm 查询更新。当前精确安装目标为 `dsh-plugin-composable-workforce@0.4.0`，[npm 归档](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.4.0.tgz) 与 GitHub 下载包的 SHA-256 相同。
- **切换来源**。两个索引提供同一个插件。现有用户可保留原来源。切换时先在原 profile 做保留数据卸载，再从新来源安装。
- **从本地归档安装**。使用新的独立路径添加归档。若切换到市场来源，先在原 profile 做保留数据卸载。
- **升级宿主**。DSH `0.3.0-rc.4` 保留插件 `0.3.0`，`0.4.0-alpha.1` 继续使用插件 `0.4.0`，升级到 `0.4.1-alpha.1` 后再选 `0.4.1`。目前没有适用于 `0.4.0-rc.2` 或 `0.3.0-rc.5` 的已验收包。
- **停止接收此来源**。在“发现”中删除该索引。移除来源不会卸载插件，完整清理请按上方指南操作。

## 访问与安装问题

[0.4.0 公网复测](../integration/verification-0.4.0-dsh-alpha.1.md#公网安装复测)覆盖了两个索引的发现、中英文详情、安装、重启、更新来源识别和卸载。

- 如果“发现”显示连接 `raw.githubusercontent.com` 超时，先确认本机能打开上方索引地址，再在 DSH 刷新。两个地址都由 GitHub Raw 提供。若该域名暂时不可用，旧宿主 `0.4.0-alpha.1` 的用户可以从 [npm 直接下载归档](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.4.0.tgz)，核对 [SHA-256](../releases/v0.4.0-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.0.tgz.sha256) 后按[本地安装说明](../integration/README.md)操作。
- 如果能打开索引却找不到可安装版本，先核对上表中的完整宿主版本，包括 `alpha` 和 `rc` 后缀。使用 `0.3.0-rc.5` 的用户应等待兼容版本。

以下为旧版 `0.3.0` 的环境记录。Windows 上独立版 pnpm 11.24.0 偶发移除报错。使用 npm 分发的 pnpm 11.29.1 和 Windows 版 12.30.1 时，公网安装、更新识别和卸载复测均通过。详见[复测记录](../integration/verification-0.3.0-dsh-rc.4.md#公网安装复测)。

[DSH 官方使用指南](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.1-alpha.1/docs/user/guide/plugin-market.zh.md) · [发布与验证流程](./PUBLISH.md) · [报告问题](https://github.com/TigerHour/DSH_Graph-Horses/issues)

## English

For DSH `0.4.1-alpha.1`, use the [local 0.4.1 archive](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz) and [verify its checksum](../releases/v0.4.1-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.1.tgz.sha256). The [Git index](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json) also offers `0.4.1`. The npm index still lists earlier releases.

This is a third-party plugin index for DeepSeek Harness. Enable **Custom plugin indexes** under **Plugins → Experimental plugins**. Open **Discover**, add either the [npm index](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/npm.json) or the [Git index](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json), and search for **Graph Horses**. For older hosts, verify the exact [npm version](https://www.npmjs.com/package/dsh-plugin-composable-workforce/v/0.4.0) or Git commit before confirming installation.

DSH checks for updates from the installed source. The npm and Git indexes provide the same plugin. Existing Git subscribers can keep their current source. Confirm the update, then restart the profile if prompted and refresh the page. Use plugin 0.4.0 with DSH 0.4.0-alpha.1 and plugin 0.3.0 with DSH 0.3.0-rc.4. No build is validated for 0.3.0-rc.5. [Plugin details](../docs/DETAIL.md) · [Installation and cleanup](../integration/README.md)

Both indexes are served by GitHub Raw. If a connection times out, check access to the index and refresh in Discover. You can also [download the npm archive](https://registry.npmjs.org/dsh-plugin-composable-workforce/-/dsh-plugin-composable-workforce-0.4.0.tgz), [verify its SHA-256](../releases/v0.4.0-dsh-alpha.1/dsh-plugin-composable-workforce-0.4.0.tgz.sha256) and [install it locally](../integration/README.md) on DSH `0.4.0-alpha.1`.
