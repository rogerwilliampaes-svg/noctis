import { mountApp } from './ui/app.js';
const app = mountApp(document.getElementById('view'), document.getElementById('view-title'), document.getElementById('flash'));
document.getElementById('nav').addEventListener('click', e => {
  const b = e.target.closest('button[data-view]');
  if (b) app.setView(b.dataset.view);
});
app.render();
