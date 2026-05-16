/**
 * 选项页面交互逻辑
 * 管理白名单/黑名单和全局设置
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

// 当前配置状态
let currentConfig = {
  whitelist: [],
  blacklist: [],
  enabled: true
};

/**
 * 获取翻译文本
 */
function i18n(key) {
  return chrome.i18n.getMessage(key);
}

/**
 * 初始化翻译
 */
function initI18n() {
  document.getElementById('textTitle').textContent = i18n('optTitle');
  document.getElementById('textHeader').textContent = i18n('optTitle');
  document.getElementById('textWhitelist').textContent = i18n('optWhitelist');
  document.getElementById('textWhitelistDesc').textContent = i18n('optWhitelistDesc');
  document.getElementById('textBlacklist').textContent = i18n('optBlacklist');
  document.getElementById('textBlacklistDesc').textContent = i18n('optBlacklistDesc');
  document.getElementById('textGlobal').textContent = i18n('optGlobal');
  document.getElementById('textDefaultEnabled').textContent = i18n('optDefaultEnabled');
  document.getElementById('saveBtn').textContent = i18n('optSave');
  
  document.getElementById('whitelistInput').placeholder = i18n('optPlaceholder');
  document.getElementById('blacklistInput').placeholder = i18n('optPlaceholder');
  document.getElementById('addWhitelistBtn').textContent = i18n('optAdd');
  document.getElementById('addBlacklistBtn').textContent = i18n('optAdd');
}

/**
 * 从存储加载配置
 */
async function loadConfig() {
  try {
    const result = await chrome.storage.local.get([
      STORAGE_KEYS.WHITELIST,
      STORAGE_KEYS.BLACKLIST,
      STORAGE_KEYS.ENABLED
    ]);
    
    currentConfig = {
      whitelist: result[STORAGE_KEYS.WHITELIST] || DEFAULT_CONFIG.whitelist,
      blacklist: result[STORAGE_KEYS.BLACKLIST] || DEFAULT_CONFIG.blacklist,
      enabled: result[STORAGE_KEYS.ENABLED] !== undefined ? result[STORAGE_KEYS.ENABLED] : DEFAULT_CONFIG.enabled
    };
    
    renderLists();
    updateSettingsUI();
  } catch (error) {
    console.error('加载配置失败:', error);
  }
}

/**
 * 渲染列表
 */
function renderLists() {
  renderList('whitelistList', currentConfig.whitelist);
  renderList('blacklistList', currentConfig.blacklist);
}

/**
 * 渲染单个列表
 * @param {string} containerId 容器ID
 * @param {string[]} items 列表项
 */
function renderList(containerId, items) {
  const container = document.getElementById(containerId);
  
  if (!items || items.length === 0) {
    container.innerHTML = `<li class="empty-hint">${i18n('optEmpty')}</li>`;
    return;
  }
  
  container.innerHTML = items.map((item, index) => `
    <li>
      <span>${item}</span>
      <button class="remove-btn" data-type="${containerId.replace('List', '')}" data-index="${index}">${chrome.i18n.getUILanguage() === 'zh-CN' ? '删除' : 'Delete'}</button>
    </li>
  `).join('');
  
  // 绑定删除事件
  container.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', handleRemoveItem);
  });
}

/**
 * 更新设置UI
 */
function updateSettingsUI() {
  document.getElementById('defaultEnabled').checked = currentConfig.enabled;
}

/**
 * 添加白名单项目
 */
function handleAddWhitelist() {
  const input = document.getElementById('whitelistInput');
  const value = input.value.trim();
  
  if (!value) return;
  
  if (!currentConfig.whitelist.includes(value)) {
    currentConfig.whitelist.push(value);
    input.value = '';
    renderLists();
  }
}

/**
 * 添加黑名单项目
 */
function handleAddBlacklist() {
  const input = document.getElementById('blacklistInput');
  const value = input.value.trim();
  
  if (!value) return;
  
  if (!currentConfig.blacklist.includes(value)) {
    currentConfig.blacklist.push(value);
    input.value = '';
    renderLists();
  }
}

/**
 * 删除列表项
 * @param {Event} event 点击事件
 */
function handleRemoveItem(event) {
  const btn = event.target;
  const type = btn.dataset.type;
  const index = parseInt(btn.dataset.index);
  
  if (type === 'whitelist') {
    currentConfig.whitelist.splice(index, 1);
  } else if (type === 'blacklist') {
    currentConfig.blacklist.splice(index, 1);
  }
  
  renderLists();
}

/**
 * 保存设置
 */
async function handleSave() {
  try {
    // 获取表单值
    currentConfig.enabled = document.getElementById('defaultEnabled').checked;
    
    // 保存到存储
    await chrome.storage.local.set({
      [STORAGE_KEYS.WHITELIST]: currentConfig.whitelist,
      [STORAGE_KEYS.BLACKLIST]: currentConfig.blacklist,
      [STORAGE_KEYS.ENABLED]: currentConfig.enabled
    });
    
    showStatus(i18n('optSaved'), 'success');
  } catch (error) {
    console.error('保存设置失败:', error);
    showStatus('Error', 'error');
  }
}

/**
 * 显示状态消息
 * @param {string} message 消息内容
 * @param {string} type 消息类型 (success/error)
 */
function showStatus(message, type) {
  const statusEl = document.getElementById('statusMessage');
  statusEl.textContent = message;
  statusEl.className = `status-message show ${type}`;
  
  setTimeout(() => {
    statusEl.className = 'status-message';
  }, 3000);
}

/**
 * 初始化选项页面
 */
function initOptions() {
  initI18n();
  // 加载配置
  loadConfig();
  
  // 绑定事件
  document.getElementById('addWhitelistBtn').addEventListener('click', handleAddWhitelist);
  document.getElementById('addBlacklistBtn').addEventListener('click', handleAddBlacklist);
  document.getElementById('saveBtn').addEventListener('click', handleSave);
  
  // 回车键添加
  document.getElementById('whitelistInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddWhitelist();
  });
  document.getElementById('blacklistInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddBlacklist();
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initOptions);
