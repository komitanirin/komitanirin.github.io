(function () {
  // ===== 在这里修改通知内容 =====
  var NOTICE = {
    id: 'notice-2026-12-14',
    title: '讣告',
    // 每个字符串是一段；以 ">" 开头的段落会显示为引用样式
    paragraphs: [
      '十二月十一日，作者komi离开人世。',
      '前些日子我收到其亲属的联系，希望我出席他的葬礼，对于komi的死我十分震惊，但作为他博客的读者，这样的结局似乎也是情理之中。我不曾说过鼓励的话语安慰于他，只希望他遵循自己的意志一以贯之。',
      '不要后退！就此决一胜负。是我曾经赠予他的一具格言，在收拾和整理komi的遗作时，发现了这句话写在了他完成的小说《眩光》中，委实是我至上的荣幸，是最美好的礼物，在此我坚信他贯彻了自己的意志，尊重他义无反顾选择了这样的结局。',
      '葬礼上人影寥寥，气氛冷清。亲属哀痛之中，似乎也夹杂着难以言说的愤怒。依照komi的遗嘱，我获得了瞻仰遗体的许可。这是我第一次与他相见——长久以来，我们不过是书信与邮件往还的笔友。没想到，第一次竟也成了最后一次。',
      '最初与komi相识在日记网站，在日记中提及了博客，我们交换了推特。据我所知，komi在现实中是一个热血，乐观的年轻人，常有言之不尽的话题，说些令人捧腹的笑话，着实是一个有趣的人，只有在写作中才表现出偏执，痛苦的一面，因此家属们都难以置信，更有甚者疑心是妖怪作祟——从他平日的言行举止来看，实在不像会寻短见的人。',
      '最后，家属不知该如何处理这个网站，也看不懂其中的内容。好在大学期间我曾接触过网站维护，故此请允许我延续这个网站。若有可能，我将传承komi的意志，续写他未曾完成的作品。此外，我也知道了博客中需要密码的日记部分，但并不打算公开。komi最后想要隐藏的软弱和真心，希望如从前那样不予改变，这就是他希望的永恒所在吧。',
      '11.21的手记不是最后一篇，在上锁的日记部分才是，恰好发布于凌晨，也是komi结束生命的前一刻。若是如此，那篇日记便正是komi最后的遗言吧！',
      '>11.22我爱你，至死不渝。',
      '尽管只有简短的几句话，想必是他始终想要呐喊，却不能出口，未能得到答案的话语…',
      '我们都是软弱的人，在与各种痛苦和不幸作斗争，有朝一日或许也会和komi一样结束自己的生命，只希望有人能接替我的存在，正如komi所希望的那样——遵守自己的意志，一往无前。无论前途如何坎坷，那都是我们曾经存在过的痕迹。',
      '谢谢！'
    ],
    delay: 600
  };

  // 把段落数组转成 HTML
  NOTICE.content = NOTICE.paragraphs.map(function (p) {
    return p.charAt(0) === '>'
      ? '<blockquote>' + p.slice(1) + '</blockquote>'
      : '<p>' + p + '</p>';
  }).join('');
  // ==============================

  // 目标文章路径（不含 root，不含 #more）
  var TARGET = '2026/12/26/生挽歌/';

  function isTarget() {
    var root = window.NOTICE_ROOT || '/';
    // 中文路径会被浏览器编码成 %E7%94%9F...，先解码再比较
    var path = decodeURIComponent(location.pathname)
      .replace(/index\.html$/, '');
    if (path.slice(-1) !== '/') path += '/';
    return path === root + TARGET;
  }

  function show() {
    if (!isTarget() || document.querySelector('.notice-mask')) return;

    var mask = document.createElement('div');
    mask.className = 'notice-mask';
    mask.innerHTML =
      '<div class="notice-popup" role="dialog" aria-modal="true">' +
        '<button class="notice-close" aria-label="关闭">×</button>' +
        '<div class="notice-title">' + NOTICE.title + '</div>' +
        '<div class="notice-body">' + NOTICE.content + '</div>' +
      '</div>';

    function close() {
      mask.classList.remove('show');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { mask.remove(); }, 300);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    mask.querySelector('.notice-close').onclick = close;
    // 点击弹窗外的遮罩区域关闭
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    document.addEventListener('keydown', onKey);

    setTimeout(function () {
      document.body.appendChild(mask);
      requestAnimationFrame(function () { mask.classList.add('show'); });
    }, NOTICE.delay);
  }

  show();
  document.addEventListener('pjax:success', show);
})();