import { initNavigation } from './components/dialog.js';

const pageModules = {
  home: () => import('./pages/home.js'),
  services: () => import('./pages/services.js'),
  'service-detail': () => import('./pages/service-detail.js'),
  news: () => import('./pages/news.js'),
  'news-detail': () => import('./pages/news-detail.js'),
  report: () => import('./pages/report.js'),
  projects: () => import('./pages/projects.js'),
  jobs: () => import('./pages/jobs.js')
};

const navByPage = {
  home: 'home',
  services: 'services',
  'service-detail': 'services',
  news: 'news',
  'news-detail': 'news',
  report: 'report',
  projects: 'projects',
  contact: 'contact',
  accessibility: 'accessibility'
};

function initCurrentNav() {
  const key = navByPage[document.body.dataset.page];
  if (!key) return;
  const link = document.querySelector(`[data-nav="${key}"]`);
  if (link) link.setAttribute('aria-current', 'page');
}

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = year;
  });
}

function showPageError(error) {
  console.error('Pagina kon niet worden geïnitialiseerd:', error);
  const main = document.getElementById('main-content');
  if (!main) return;

  const alert = document.createElement('div');
  alert.className = 'alert';
  alert.setAttribute('role', 'alert');

  const title = document.createElement('h2');
  title.textContent = 'Deze pagina kon niet worden geladen';

  const text = document.createElement('p');
  text.textContent = 'Er ging iets mis bij het laden van de inhoud. Probeer de pagina opnieuw.';

  const retry = document.createElement('button');
  retry.className = 'button';
  retry.type = 'button';
  retry.textContent = 'Opnieuw laden';
  retry.addEventListener('click', () => window.location.reload());

  alert.append(title, text, retry);
  main.prepend(alert);
}

async function init() {
  document.documentElement.dataset.js = 'true';
  initNavigation();
  initCurrentNav();
  initYear();

  const loader = pageModules[document.body.dataset.page];
  if (!loader) return;

  try {
    const module = await loader();
    await module.init?.();
  } catch (error) {
    showPageError(error);
  }
}

init();
