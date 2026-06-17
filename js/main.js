function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderTags(tags) {
  if (!tags || tags.length === 0) return '';
  return `<div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
}

function showError(msg) {
  document.getElementById('app').innerHTML = `<p class="error-message">${msg}</p>`;
}

function renderList(posts) {
  document.title = 'my blog';
  const ul = document.createElement('ul');
  ul.className = 'post-list';
  posts.forEach(post => {
    const li = document.createElement('li');
    li.innerHTML = `
      <a href="#${encodeURIComponent(post.slug)}" class="post-card">
        <div class="post-card-title">${post.title}</div>
        <div class="post-card-meta">
          <span class="post-date">${formatDate(post.date)}</span>
          ${renderTags(post.tags)}
        </div>
      </a>
    `;
    ul.appendChild(li);
  });

  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(ul);
}

function renderPost(meta, markdown) {
  document.title = `${meta.title} — my blog`;
  const body = markdown.replace(/^---[\s\S]*?---\n?/, '').trim();

  document.getElementById('app').innerHTML = `
    <a href="#" class="back-link">← 목록으로</a>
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
  window.scrollTo(0, 0);
}

let postsCache = null;

function fetchPosts() {
  if (postsCache) return Promise.resolve(postsCache);
  return fetch('posts/posts.json')
    .then(r => r.json())
    .then(posts => {
      postsCache = posts.sort((a, b) => b.date.localeCompare(a.date));
      return postsCache;
    });
}

function route() {
  const hash = decodeURIComponent(location.hash.slice(1));

  fetchPosts()
    .then(posts => {
      if (!hash) {
        renderList(posts);
        return;
      }

      const meta = posts.find(p => p.slug === hash);
      if (!meta) {
        showError('존재하지 않는 포스트입니다.');
        return;
      }

      return fetch(meta.file)
        .then(r => {
          if (!r.ok) throw new Error();
          return r.text();
        })
        .then(md => renderPost(meta, md));
    })
    .catch(() => showError('불러오는 중 오류가 발생했습니다.'));
}

window.addEventListener('hashchange', route);
route();
