/**
 * 后台服务工作者
 * 处理扩展生命周期、消息传递、右键菜单管理
 */

// 存储键名常量
const STORAGE_KEYS = {
  ENABLED: 'unlock_copy_enabled',
  WHITELIST: 'unlock_copy_whitelist',
  BLACKLIST: 'unlock_copy_blacklist'
};

// 默认配置
const DEFAULT_CONFIG = {
  enabled: true,
  whitelist: [],
  blacklist: []
};

/**
 * 获取插件状态
 */
async function getEnabledStatus() {
  try {
    const result = await chrome.storage.local.get(STORAGE_KEYS.ENABLED);
    return result[STORAGE_KEYS.ENABLED] !== undefined ? result[STORAGE_KEYS.ENABLED] : DEFAULT_CONFIG.enabled;
  } catch (error) {
    return DEFAULT_CONFIG.enabled;
  }
}

/**
 * 设置插件状态
 */
async function setEnabledStatus(enabled) {
  try {
    await chrome.storage.local.set({ [STORAGE_KEYS.ENABLED]: enabled });
  } catch (error) {
    console.error('设置启用状态失败:', error);
  }
}

/**
 * 切换插件启用状态
 */
async function toggleEnabled() {
  const current = await getEnabledStatus();
  const next = !current;
  await setEnabledStatus(next);
  return next;
}

/**
 * 刷新当前标签页
 */
async function reloadCurrentTab() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.id && !tab.url.startsWith('chrome://')) {
      await chrome.tabs.reload(tab.id);
    }
  } catch (error) {
    console.error('刷新页面失败:', error);
  }
}

/**
 * 创建右键菜单
 */
async function createContextMenu() {
  try {
    await chrome.contextMenus.removeAll();
    chrome.contextMenus.create({
      id: 'unlock-copy-toggle',
      title: '切换解锁状态',
      contexts: ['action']
    });
  } catch (e) {}
}

/**
 * 初始化
 */
function init() {
  // 监听右键菜单
  chrome.contextMenus.onClicked.addListener(async (info) => {
    if (info.menuItemId === 'unlock-copy-toggle') {
      await toggleEnabled();
      await reloadCurrentTab();
    }
  });

  // 监听快捷键
  chrome.commands.onCommand.addListener(async (command) => {
    if (command === 'toggle-enabled') {
      await toggleEnabled();
      await reloadCurrentTab();
    }
  });

  // 消息处理
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'getEnabled') {
      getEnabledStatus().then(enabled => sendResponse({ enabled }));
      return true;
    }
    if (message.type === 'toggle') {
      toggleEnabled().then(enabled => {
        sendResponse({ enabled });
        reloadCurrentTab();
      });
      return true;
    }
  });

  // 安装初始化
  chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set(DEFAULT_CONFIG);
    createContextMenu();
  });

  console.log('[Unlock Copy] 后台脚本已就绪');
}

init();
