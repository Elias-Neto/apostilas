// Aplica tema e cor antes da página aparecer (evita piscar).
try {
  const r = document.documentElement;
  r.dataset.theme = localStorage.getItem('apostila-tema') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  const c = localStorage.getItem('apostila-cor');
  if (c) r.style.setProperty('--pick', c);
} catch { document.documentElement.dataset.theme = 'light'; }
