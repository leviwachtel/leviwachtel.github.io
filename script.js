// Remove ChatGPT referral parameters from the visible portfolio URL.
(() => {
  const url = new URL(window.location.href);
  let changed = false;
  for (const key of ['utm_source', 'source']) {
    if (url.searchParams.getAll(key).some(value => /^(?:www\.)?chatgpt(?:\.com)?$/i.test(value))) {
      const remaining = url.searchParams.getAll(key).filter(value => !/^(?:www\.)?chatgpt(?:\.com)?$/i.test(value));
      url.searchParams.delete(key);
      remaining.forEach(value => url.searchParams.append(key, value));
      changed = true;
    }
  }
  if (changed) window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
})();

const viewer = document.getElementById('image-viewer');
const image = document.getElementById('viewer-img');
let trigger;
document.querySelectorAll('[data-image]').forEach(link => {
  link.addEventListener('click', event => {
    if (!viewer?.showModal) return;
    event.preventDefault();
    trigger = link;
    image.src = link.dataset.image;
    image.alt = link.dataset.alt || '';
    viewer.showModal();
  });
});
viewer?.querySelector('.close-viewer')?.addEventListener('click', () => viewer.close());
viewer?.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer?.addEventListener('close', () => trigger?.focus());
