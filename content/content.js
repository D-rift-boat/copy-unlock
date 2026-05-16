/**
 * 解锁复制插件 - 精简版
 * 仅保留 复制、剪切、选中、F12 功能
 */

// ============ 注册捕获监听器 ============
// 使用捕获阶段 (capture: true) 来拦截网页自身的限制脚本
const capture = { capture: true, passive: false };

// 1. 允许文本选择
document.addEventListener('selectstart', function(e) {
    e.stopImmediatePropagation();
}, capture);

// 2. 允许复制
document.addEventListener('copy', function(e) {
    e.stopImmediatePropagation();
}, capture);

// 3. 允许剪切
document.addEventListener('cut', function(e) {
    e.stopImmediatePropagation();
}, capture);

// 4. 允许右键菜单 (通常是复制功能的入口)
document.addEventListener('contextmenu', function(e) {
    e.stopImmediatePropagation();
}, capture);

// 5. 键盘事件处理：防止网页拦截常用快捷键
document.addEventListener('keydown', function(e) {
    const key = e.key; // 使用 e.key 代替 keyCode，更现代
    const ctrl = e.ctrlKey || e.metaKey; // 兼容 Mac (Command键)
    const shift = e.shiftKey;

    // F12 - 开发者工具
    if (key === 'F12') {
        e.stopImmediatePropagation();
        // 不要 call preventDefault()，让浏览器默认行为（打开控制台）继续
        return;
    }
    
    // Ctrl+Shift+I / J (DevTools)
    if (ctrl && shift && (key === 'I' || key === 'i' || key === 'J' || key === 'j')) {
        e.stopImmediatePropagation();
        return;
    }
    
    // Ctrl+C (复制), Ctrl+X (剪切), Ctrl+A (全选)
    if (ctrl && (key === 'c' || key === 'C' || key === 'x' || key === 'X' || key === 'a' || key === 'A')) {
        e.stopImmediatePropagation();
        return;
    }
}, capture);

console.log('[Unlock Copy] 插件已精简，仅保留核心解锁功能');

// ============ 消息监听 ============
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.type === 'getStatus' || request.type === 'getEnabled') {
        sendResponse({ enabled: true });
    }
});
