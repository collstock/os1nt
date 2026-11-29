// blog-scripts.js
// Handles search, keyword filtering, and bookmarks for blog.html

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('post-search');
  const searchClear = document.getElementById('post-search-clear');
  const posts = Array.from(document.querySelectorAll('.post-card'));
  const countEl = document.getElementById('post-count');
  const searchStatus = document.getElementById('post-search-status');
  const noResults = document.getElementById('post-no-results');
  const keywordFilter = document.getElementById('keyword-filter');
  const keywordOptions = document.getElementById('keyword-options');
  const keywordClear = document.getElementById('keyword-clear');
  const fullPostText = new Map();
  const postKeywords = new Map();
  const keywords = new Map();
  const keywordButtons = [];

  posts.forEach(post => {
    const tags = Array.from(post.querySelectorAll('.tag-list .chip'), tag => tag.textContent.trim());
    postKeywords.set(post, new Set(tags.map(tag => tag.toLowerCase())));
    tags.forEach(tag => {
      if (tag && !keywords.has(tag.toLowerCase())) keywords.set(tag.toLowerCase(), tag);
    });
  });

  Array.from(keywords.entries()).sort((a, b) => a[1].localeCompare(b[1])).forEach(([value, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.value = value;
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      filterPosts();
    });
    keywordOptions.append(button);
    keywordButtons.push(button);
  });
  keywordFilter.hidden = keywordButtons.length === 0;
  keywordClear.addEventListener('click', () => {
    keywordButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
    filterPosts();
  });

  function filterPosts(){
    const query = searchInput.value.trim().toLowerCase();
    const selectedKeywords = keywordButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.value);
    let visible = 0;
    posts.forEach(post => {
      const titleEl = post.querySelector('.card-title h2');
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const tagEls = post.querySelectorAll('.chip');
      const tags = Array.from(tagEls).map(el => el.textContent.toLowerCase()).join(' ');
      const fullText = `${post.textContent} ${fullPostText.get(post) || ''}`.toLowerCase();
      const matchesSearch = !query || title.includes(query) || tags.includes(query) || fullText.includes(query);
      const match = matchesSearch && selectedKeywords.every(keyword => postKeywords.get(post).has(keyword));
      post.style.display = match ? '' : 'none';
      if(match) visible++;
    });
    if (countEl) countEl.textContent = visible;
    noResults.hidden = visible !== 0;
  }

  const updateClear = () => {
    if (!searchClear || !searchInput) return;
    if (searchInput.value && searchInput.value.trim().length > 0) {
      searchClear.removeAttribute('hidden');
    } else {
      searchClear.setAttribute('hidden', '');
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => { updateClear(); filterPosts(); });
    searchInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        searchInput.value = '';
        updateClear();
        filterPosts();
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (!searchInput) return;
      searchInput.value = '';
      updateClear();
      searchInput.focus();
      filterPosts();
    });
  }

  updateClear();
  filterPosts();

  Promise.allSettled(posts.map(async post => {
    const link = post.querySelector('.read-more');
    if (!link) throw new Error('Post is missing its full article link');
    const response = await fetch(link.href);
    if (!response.ok) throw new Error(`Could not load ${link.href}: ${response.status}`);
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const body = page.querySelector('.post-card .card-body');
    if (!body) throw new Error(`Could not find article content in ${link.href}`);
    fullPostText.set(post, body.textContent);
  })).then(results => {
    const failures = results.filter(result => result.status === 'rejected');
    if (failures.length) {
      failures.forEach(result => console.error(result.reason));
      searchStatus.textContent = 'Some full posts could not be loaded for search; results may be incomplete.';
    } else {
      searchStatus.hidden = true;
    }
    filterPosts();
  });

  // Bookmark functionality
  const bookmarkButtons = document.querySelectorAll('.btn.small');
  const BOOKMARKS_KEY = 'blog_bookmarks';

  function getBookmarks() {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  function saveBookmarks(bookmarks) {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }

  function getPostTitle(button) {
    const titleEl = button.closest('.post-card').querySelector('.card-title h2');
    return titleEl ? titleEl.textContent : '';
  }

  function updateButtonState(button, isBookmarked) {
    if (isBookmarked) {
      button.classList.add('bookmarked');
      button.textContent = '★ Bookmarked';
    } else {
      button.classList.remove('bookmarked');
      button.textContent = 'Bookmark';
    }
  }

  function initBookmarks() {
    const bookmarks = getBookmarks();
    bookmarkButtons.forEach(button => {
      const title = getPostTitle(button);
      const isBookmarked = bookmarks.includes(title);
      updateButtonState(button, isBookmarked);

      button.addEventListener('click', () => {
        const currentBookmarks = getBookmarks();
        const isCurrentlyBookmarked = currentBookmarks.includes(title);

        if (isCurrentlyBookmarked) {
          const index = currentBookmarks.indexOf(title);
          currentBookmarks.splice(index, 1);
        } else {
          currentBookmarks.push(title);
        }

        saveBookmarks(currentBookmarks);
        updateButtonState(button, !isCurrentlyBookmarked);
      });
    });
  }

  initBookmarks();
});
