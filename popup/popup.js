/**
 * 弹出窗口交互逻辑
 */

/**
 * 获取翻译文本
 */
function i18n(key) {
  return chrome.i18n.getMessage(key);
}

/**
 * 获取当前插件状态
 */
async function getCurrentStatus() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'getEnabled' });
    return response.enabled;
  } catch (error) {
    console.error('获取状态失败:', error);
    return false;
  }
}

/**
 * 更新UI显示
 * @param {boolean} enabled 当前启用状态
 */
function updateUI(enabled) {
  const statusValue = document.getElementById('statusValue');
  const toggleBtn = document.getElementById('toggleBtn');
  const toggleIcon = document.getElementById('toggleIcon');
  const toggleText = document.getElementById('toggleText');
  
  if (enabled) {
    statusValue.textContent = i18n('statusEnabled');
    statusValue.className = 'status-value enabled';
    toggleBtn.className = 'toggle-btn enabled';
    toggleIcon.textContent = '🔒';
    toggleText.textContent = i18n('btnDisable');
  } else {
    statusValue.textContent = i18n('statusDisabled');
    statusValue.className = 'status-value disabled';
    toggleBtn.className = 'toggle-btn disabled';
    toggleIcon.textContent = '🔓';
    toggleText.textContent = i18n('btnEnable');
  }

  // 静态文本翻译
  document.getElementById('textAppTitle').textContent = i18n('appName');
  document.getElementById('labelCurrentStatus').textContent = i18n('toggleStatus');
  document.getElementById('textRefresh').textContent = i18n('btnRefresh');
  document.getElementById('textOptions').textContent = i18n('btnOptions');
  document.getElementById('textShortcut').textContent = (chrome.i18n.getUILanguage() === 'zh-CN' ? '快捷键: ' : 'Shortcut: ') + 'Alt+Shift+C';
}

/**
 * 切换插件状态
 */
async function handleToggle() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'toggle' });
    updateUI(response.enabled);
  } catch (error) {
    console.error('切换状态失败:', error);
  }
}

/**
 * 刷新当前标签页
 */
async function handleRefresh() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.id) {
      await chrome.tabs.reload(tab.id);
    }
  } catch (error) {
    console.error('刷新页面失败:', error);
  }
}

/**
 * 打开选项页面
 */
function handleOptions() {
  chrome.runtime.openOptionsPage();
  window.close();
}

/**
 * 初始化弹出窗口
 */
async function initPopup() {
  console.log('[Unlock Copy] Locale:', chrome.i18n.getUILanguage());
  // 获取当前状态并更新UI
  const enabled = await getCurrentStatus();
  updateUI(enabled);
  
  // 绑定事件
  document.getElementById('toggleBtn').addEventListener('click', handleToggle);
  document.getElementById('refreshBtn').addEventListener('click', handleRefresh);
  document.getElementById('optionsBtn').addEventListener('click', handleOptions);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initPopup);
