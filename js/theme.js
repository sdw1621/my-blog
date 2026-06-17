(function () {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function updateButton(theme) {
    // 두 가지 네온 팔레트 전환 (시안/마젠타 ↔ 그린/핑크)
    btn.textContent = theme === 'dark' ? '◇ CYAN' : '◆ GREEN';
    btn.setAttribute('aria-label', theme === 'dark' ? '그린 네온으로 전환' : '시안 네온으로 전환');
  }

  const current = document.documentElement.getAttribute('data-theme') || 'light';
  updateButton(current);

  btn.addEventListener('click', function () {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateButton(next);
  });
});
