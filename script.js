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
