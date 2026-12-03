const enquiry = document.querySelector('#portfolio-form');
const closeEnquiry = document.querySelector('.portfolio-close');
const floatingEnquiry = document.querySelector('.btn-contact');
const heroEnquiry = document.querySelector('.btn-contact-trigger');
const panel = document.querySelector('#popupContact');
let opener;

floatingEnquiry.setAttribute('aria-label', '견적문의');
document.querySelector('.back_top').setAttribute('aria-label', '맨 위로');
document.body.append(panel);
panel.setAttribute('role', 'dialog');
panel.setAttribute('aria-label', '견적문의');
panel.hidden = true;

function setEnquiry(open) {
  panel.hidden = !open;
  floatingEnquiry.classList.toggle('active', open);
  for (const trigger of [floatingEnquiry, heroEnquiry]) {
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', String(open));
  }
  if (open) enquiry.elements.name.focus({preventScroll: true});
  else opener?.focus({preventScroll: true});
}
setEnquiry(false);
for (const trigger of [floatingEnquiry, heroEnquiry]) {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (panel.hidden) opener = trigger;
    setEnquiry(panel.hidden);
  }, {capture: true});
}
closeEnquiry.addEventListener('click', () => setEnquiry(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !panel.hidden) setEnquiry(false);
});
document.querySelector('.navbar-brand').addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({top: 0, behavior: 'smooth'});
});
for (const link of document.querySelectorAll('#navbarCollapse a')) {
  link.addEventListener('click', () => {
    if (document.querySelector('#navbarCollapse').classList.contains('show')) {
      document.querySelector('.navbar-toggler').click();
    }
  });
}
enquiry.addEventListener('submit', (event) => {
  event.preventDefault();
  enquiry.querySelector('[role="status"]').textContent = '데모 입력을 확인했습니다. 메시지는 전송되지 않았습니다.';
});
for (const card of document.querySelectorAll('.flip-card')) {
  card.addEventListener('click', (event) => event.preventDefault());
}
