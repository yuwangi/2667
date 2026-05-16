// 轻量 UI：Toast + Modal + Loading Skeleton

export function showToast(message, type = 'info', timeout = 2000) {
  let container = document.querySelector('#toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed z-50 top-4 left-1/2 -translate-x-1/2 space-y-2';
    document.body.appendChild(container);
  }
  const color =
    type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-slate-800';
  const el = document.createElement('div');
  el.className =
    `${color} text-white px-4 py-2 rounded-xl shadow transition-opacity opacity-0`;
  el.textContent = message;
  container.appendChild(el);
  requestAnimationFrame(() => (el.style.opacity = '1'));
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, timeout);
}

export function showConfirm({ title = '确认操作', message = '确定要执行该操作吗？' } = {}) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className =
      'fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4';
    const modal = document.createElement('div');
    modal.className = 'bg-white rounded-2xl p-6 w-full max-w-sm shadow-card';
    modal.innerHTML = `
      <h3 class="text-lg font-semibold mb-2">${title}</h3>
      <p class="text-slate-600 mb-6">${message}</p>
      <div class="flex justify-end gap-3">
        <button id="confirm-cancel" class="btn-outline">取消</button>
        <button id="confirm-ok" class="btn">确认</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    modal.querySelector('#confirm-cancel').onclick = () => {
      overlay.remove();
      resolve(false);
    };
    modal.querySelector('#confirm-ok').onclick = () => {
      overlay.remove();
      resolve(true);
    };
  });
}

export function showLoading(el, show = true) {
  if (show) {
    el.classList.add('animate-pulse', 'bg-slate-100', 'text-transparent');
  } else {
    el.classList.remove('animate-pulse', 'bg-slate-100', 'text-transparent');
  }
}

// 全局错误捕获（Error Boundary 等价实现）
window.addEventListener('error', () => {
  showToast('页面发生错误，请刷新重试', 'error', 3000);
});
window.addEventListener('unhandledrejection', () => {
  showToast('网络异常或数据错误，请稍后再试', 'error', 3000);
});

