const button = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
  button.textContent = open ? 'Close' : 'Menu';
}
button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const form = document.querySelector('#intake');
if (form) {
  const status = document.querySelector('#status');
  const send = form.querySelector('button');
  const failed = 'Your request was not sent. Please email loretta@lotown.co instead.';
  form.addEventListener('submit', async e => {
    e.preventDefault();
    send.disabled = true;
    status.textContent = 'Sending…';
    try {
      const reply = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!reply.ok) throw new Error();
      form.reset();
      status.textContent = 'Thank you! Your request was sent.';
    } catch {
      status.textContent = failed;
    }
    send.disabled = false;
  });
}
