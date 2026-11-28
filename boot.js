const body = document.body;
const welcome = document.querySelector('#welcome');
const enter = document.querySelector('#enter');
const status = document.querySelector('#load-status');
const chrome = [...document.querySelectorAll('header, footer, #labels, #intro, #list, #about')];
chrome.forEach(element => { element.inert = true; });
let failed = false;
function landed() {
  body.dataset.stage = 'exploring';
  welcome.hidden = true;
  chrome.forEach(element => { element.inert = false; });
  document.querySelector('#world').setAttribute('tabindex', '-1');
  document.querySelector('#world').focus({preventScroll: true});
}
window.addEventListener('portfolio:landed', landed, {once: true});
enter.addEventListener('click', () => {
  if (enter.disabled || body.dataset.stage !== 'ready') return;
  body.dataset.stage = 'entering';
  enter.disabled = true;
  welcome.inert = true;
  window.dispatchEvent(new Event('portfolio:enter'));
  if (failed || document.documentElement.dataset.webgl === 'unavailable') landed();
});
async function prepare() {
  const minimumIntro = new Promise(resolve => setTimeout(resolve, 2200));
  try {
    await Promise.all([import('./app.js?v=20261128-entrance3'), minimumIntro]);
    await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 1800))]);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    status.textContent = 'Можно войти';
  } catch (error) {
    console.error('Portfolio initialization failed', error);
    failed = true;
    status.textContent = '3D недоступно. Открыть проекты';
    enter.querySelector('span').textContent = 'GitHub ↗';
    enter.addEventListener('click', () => { location.href = 'https://github.com/gglev'; }, {once: true});
  }
  body.dataset.stage = 'ready';
  welcome.setAttribute('aria-busy', 'false');
  enter.disabled = false;
  enter.focus({preventScroll: true});
}
prepare();
