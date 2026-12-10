// 李雪峰 · 个人主页交互脚本（无依赖，双击 index.html 即可运行）
(function () {
  // 1. 移动端菜单
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (btn) btn.addEventListener('click', function () { nav.classList.toggle('open'); });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });

  // 2. 滚动时高亮当前栏目
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY + 120, current = null;
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
    if (toTop) toTop.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0 }); });

  // 3. 论文统计：自动计数，新增论文后无需手改数字
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));
  function count(tag) {
    return pubs.filter(function (p) { return (' ' + p.dataset.tags + ' ').indexOf(' ' + tag + ' ') > -1; }).length;
  }
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var k = el.dataset.count;
    el.textContent = k === 'all' ? pubs.length : count(k);
  });

  // 4. 论文筛选（没有对应论文的筛选按钮自动隐藏）
  document.querySelectorAll('.pub-tools button').forEach(function (b) {
    if (b.dataset.filter !== 'all' && count(b.dataset.filter) === 0) { b.style.display = 'none'; return; }
    b.addEventListener('click', function () {
      document.querySelectorAll('.pub-tools button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      var f = b.dataset.filter;
      pubs.forEach(function (p) {
        var show = f === 'all' || (' ' + p.dataset.tags + ' ').indexOf(' ' + f + ' ') > -1;
        p.classList.toggle('hidden', !show);
      });
    });
  });

  // 5. 页脚年份
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
