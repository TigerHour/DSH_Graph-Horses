<img src="./icon.svg" width="68" height="68" alt="Graph Horses">

# Graph Horses · DSH 插件市场

由 [TigerHour](https://github.com/TigerHour) 维护的第三方索引，使用 DSH 官方格式 1。

**在 DSH 中粘贴此地址**

```text
https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json
```

1. 在 **插件 → 实验性插件** 开启 **自定义插件索引**。
2. 在 **发现 → 添加索引源** 中粘贴上面的完整地址。
3. 搜索 **Graph Horses**。核对来源、版本和宿主要求后确认安装。按提示重启当前 profile 并刷新页面。

## Graph Horses 数字员工

为项目配置岗位、团队、知识库与工作流，在原生对话中分派任务并验收交付物。

| 插件 | 适用宿主 | Node.js | 安装来源 |
| --- | --- | --- | --- |
| [`dsh-plugin-composable-workforce`](../docs/DETAIL.zh.md) `0.3.0` | `0.3.0-rc.4` | `^24.22.3 \|\| >=26.13.1` | 本仓库固定 Git 提交 |

[查看索引](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json) · [下载 .tgz](https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/releases/v0.3.0-dsh-rc.4/dsh-plugin-composable-workforce-0.3.0.tgz) · [SHA-256](../releases/v0.3.0-dsh-rc.4/dsh-plugin-composable-workforce-0.3.0.tgz.sha256) · [验收记录](../integration/verification-0.3.0-dsh-rc.4.md) · [安装与卸载](../integration/README.md)

## 版本更新

- **从此索引安装**。发布时根据验收记录生成索引。DSH 读取或刷新时，会识别同一 Git 仓库目录中更高、兼容的插件版本。索引有缓存，用“刷新”可立即重取。安装更新需用户确认。
- **从 npm 安装**。DSH 通过对应的 registry 查询更高版本。只有在线包完整性校验通过后，发布命令才会生成相应的 npm 索引。
- **从本地归档安装**。使用新的独立路径添加归档。若切换到市场来源，先在原 profile 做保留数据卸载。
- **从 DSH `0.3.0-rc.2` 升级**。插件版本仍为 `0.3.0`。同号构建不会出现更高版本提示，请核对新包哈希及 `engines.dsh`。
- **停止接收此来源**。在“发现”中删除该索引。移除来源不会卸载插件，完整清理请按上方指南操作。

Windows 上独立版 pnpm 11.24.0 偶发移除报错。使用 npm 分发的 pnpm 11.29.1 和 Windows 版 12.30.1 时，公网安装、更新识别和卸载复测均通过。详见[复测记录](../integration/verification-0.3.0-dsh-rc.4.md#公网安装复测)。

[DSH 官方使用指南](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/user/guide/plugin-market.zh.md) · [发布与验证流程](./PUBLISH.md) · [报告问题](https://github.com/TigerHour/DSH_Graph-Horses/issues)

## English

This is a third-party plugin index for DeepSeek Harness. Enable **Custom plugin indexes** under **Plugins → Experimental plugins**. Open **Discover**, add the raw index URL above, and search for **Graph Horses**. Verify the repository and commit before confirming installation.

DSH can offer newer compatible versions from the same Git source when it refreshes the index. Confirm the update, then restart the profile if prompted and refresh the page. The rc.2 and rc.4 builds both use plugin version 0.3.0. Reinstall from the new source to switch between them. [Plugin details](../docs/DETAIL.md) · [Installation and cleanup](../integration/README.md)
