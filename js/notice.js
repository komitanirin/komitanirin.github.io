(function () {
  // ===== 在这里修改通知内容 =====
  var NOTICE = {
    id: 'notice-2026-12-07',   // 发新通知时改一下 id，已选择"不再提示"的用户会重新看到
    title: '站点通知——所有内容已停止更新',
    content: '春天到来时，母亲便能退休了，兄长或许也要结婚了吧，朋友们也找到了各自的归宿，真是美丽又脆弱的一场梦。'
    delay: 600
  };
  // ==============================

  var KEY = 'notice_closed_' + NOTICE.id;

  function isHome() {
    var root = window.NOTICE_ROOT || '/';
    var path = location.pathname;
    return path === root || path === root + 'index.html';
  }
  function isClosed() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function remember() {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
  }

  function show() {
    if (!isHome() || isClosed() || document.querySelector('.notice-mask')) return;

    var mask = document.createElement('div');
    mask.className = 'notice-mask';
    mask.innerHTML =
      '<div class="notice-popup" role="dialog" aria-modal="true">' +
        '<button class="notice-close" aria-label="关闭">×</button>' +
        '<div class="notice-title">' + NOTICE.title + '</div>' +
        '<div class="notice-body">' + NOTICE.content + '</div>' +
        '<div class="notice-footer">' +
          '<button class="notice-never">不再提示</button>' +
          '<button class="notice-ok">知道了</button>' +
        '</div>' +
      '</div>';

    function close(forever) {
      if (forever) remember();
      mask.classList.remove('show');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { mask.remove(); }, 300);
    }
    function onKey(e) { if (e.key === 'Escape') close(false); }

    mask.querySelector('.notice-close').onclick = function () { close(false); };
    mask.querySelector('.notice-ok').onclick = function () { close(false); };
    mask.querySelector('.notice-never').onclick = function () { close(true); };
    mask.addEventListener('click', function (e) { if (e.target === mask) close(false); });
    document.addEventListener('keydown', onKey);

    setTimeout(function () {
      document.body.appendChild(mask);
      // 下一帧再加 show，保证过渡动画生效
      requestAnimationFrame(function () { mask.classList.add('show'); });
    }, NOTICE.delay);
  }

  show();
  // NexT 开启 pjax 时，切换页面不会重新加载脚本，这里监听切换事件
  document.addEventListener('pjax:success', show);
})();