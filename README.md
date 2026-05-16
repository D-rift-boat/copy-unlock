# Unlock Copy

[English](#english) | [中文](#chinese)

<a name="english"></a>
## English

A minimalist, invisible browser extension designed to unlock copy, cut, and text selection restrictions on websites, while restoring F12 developer tools.

### 🌟 Features

- **Minimalist Design**: Focuses solely on core unlocking functionality without redundant UI elements or complex configurations.
- **Invisible Operation**: Optimized interception logic ensures no interference with normal website interactions (clicks, hovers, button states, etc.).
- **Core Unlocking**:
  - 🔓 **Unlock Copy/Cut**: Restores `Ctrl+C` / `Ctrl+X` and context menu copy functionality.
  - 📝 **Unlock Selection**: Restores text selection via mouse dragging.
  - 🛠️ **Restore DevTools**: Ensures `F12`, `Ctrl+Shift+I/J` shortcuts are always available.
  - 🖱️ **Restore Context Menu**: Intercepts custom scripts that block the right-click menu.
- **High Performance**: Uses capture-phase event interception, avoiding DOM traversal or style modification, resulting in near-zero performance overhead.
- **Privacy & Security**: Requires minimal permissions and collects no user data.

### 🛠️ Installation

As this is currently a developer version, you can install it manually:

1. Download or clone this repository to your local machine.
2. Open Chrome or any Chromium-based browser (Edge, Brave, etc.).
3. Navigate to `chrome://extensions/`.
4. Enable **"Developer mode"** in the top right corner.
5. Click **"Load unpacked"** in the top left corner.
6. Select the folder where this project is located.

---

<a name="chinese"></a>
## 中文

一个极致精简、无感知的浏览器插件，专门用于解除网页上的复制、剪切、选中限制，并恢复 F12 开发者工具功能。

### 🌟 特性

- **极简设计**：只保留最核心的解锁功能，不添加任何多余的视觉元素或复杂的配置。
- **无感运行**：优化了拦截逻辑，确保不会干扰原网页的正常交互（如点击、悬停、按钮状态等）。
- **核心解锁**：
  - 🔓 **解除复制/剪切限制**：恢复 `Ctrl+C` / `Ctrl+X` 及右键菜单复制功能。
  - 📝 **解除选中限制**：恢复鼠标拖动选择文本的功能。
  - 🛠️ **恢复开发者工具**：确保 `F12`、`Ctrl+Shift+I/J` 等快捷键始终可用。
  - 🖱️ **恢复右键菜单**：拦截网页自定义的右键屏蔽脚本。
- **高性能**：采用捕获阶段事件拦截技术，无需遍历 DOM 修改样式，几乎零性能损耗。
- **隐私安全**：无需多余权限，不收集任何用户数据。

### 🛠️ 安装方法

1. 下载或克隆本项目到本地。
2. 打开 Chrome 或类 Chromium 浏览器（如 Edge, Brave 等）。
3. 在地址栏输入 `chrome://extensions/` 并回车。
4. 在页面右上角开启 **"开发者模式" (Developer mode)**。
5. 点击左上角的 **"加载已解压的扩展程序" (Load unpacked)**。
6. 选择本项目所在的文件夹即可完成安装。

## 📄 License

[MIT License](LICENSE)
