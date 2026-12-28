const one = selector => document.querySelector(selector);
const dialog = one('dialog');
const video = one('video');
if (dialog.showModal && video.canPlayType('video/mp4')) {
  document.querySelectorAll('[data-play]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      dialog.showModal();
      video.currentTime = 0;
      video.play().catch(() => { video.controls = true; });
    });
  });
}
dialog.addEventListener('close', () => video.pause());
one('dialog button').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

const menu = one('#menu');
const nav = one('nav');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => showMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) showMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

const modes = [
  [1, one('#result').textContent],
  [3, 'До трёх недавних фоновых вкладок остаются в памяти до пяти минут. Удобно, если вы часто переключаетесь между страницами.'],
  [6, 'Luma приостанавливает фоновые страницы без автоматической выгрузки. Вкладки остаются в памяти.']
];
const buttons = document.querySelectorAll('.modes button');
const tabs = document.querySelectorAll('.tabs b');
buttons.forEach((button, index) => {
  button.onclick = () => {
    one('.modes').style.setProperty('--offset', index * 100 + '%');
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const [count, text] = modes[index];
    tabs.forEach((tab, n) => {
      tab.style.transitionDelay = n * 40 + 'ms';
      tab.classList.toggle('active', n < count);
    });
    one('#result').textContent = text;
  };
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('.appear').forEach(section => observer.observe(section));
}
