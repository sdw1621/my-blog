const slug = new URLSearchParams(location.search).get('post');
const container = document.getElementById('post-container');

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderTags(tags) {
  if (!tags || tags.length === 0) return '';
  return `<div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
}

function showError(msg) {
  container.innerHTML = `<p class="error-message">${msg}</p>`;
}

if (!slug) {
  showError('포스트를 찾을 수 없습니다.');
} else {
  fetch('posts/posts.json')
    .then(r => r.json())
    .then(posts => {
      const meta = posts.find(p => p.slug === slug);
      if (!meta) {
        showError('존재하지 않는 포스트입니다.');
        return;
      }

      document.title = `${meta.title} — my blog`;

      return fetch(meta.file)
        .then(r => {
          if (!r.ok) throw new Error('파일 없음');
          return r.text();
        })
        .then(md => {
          // 프론트매터 제거 (--- ... --- 블록)
          const body = md.replace(/^---[\s\S]*?---\n?/, '').trim();

          container.innerHTML = `
            <a href="index.html" class="back-link">← 목록으로</a>
            <div class="post-header">
              <h1 class="post-title">${meta.title}</h1>
              <div class="post-meta">
                <span class="post-date">${formatDate(meta.date)}</span>
                ${renderTags(meta.tags)}
              </div>
            </div>
            <article class="prose" id="post-content"></article>
          `;

          document.getElementById('post-content').innerHTML = marked.parse(body);
        });
    })
    .catch(() => {
      showError('포스트를 불러오지 못했습니다.');
    });
}
