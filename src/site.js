const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobileLayout = window.matchMedia('(max-width: 770px)');

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.hidden = mobileLayout.matches && !open;
}

function adaptMenu() {
  menu.hidden = !mobileLayout.matches;
  navigation.classList.toggle('is-collapsible', mobileLayout.matches);
  showMenu(false);
}

adaptMenu();
mobileLayout.addEventListener('change', adaptMenu);
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) showMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}

const form = document.querySelector('#visit-form');
if (form) {
  const date = form.elements.data;
  const service = form.elements.servico;
  const requestedService = new URLSearchParams(window.location.search).get('servico');
  const todayInRibeirao = new Intl.DateTimeFormat('fr-CA', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  function updateMinDate() {
    date.min = todayInRibeirao.format(new Date());
  }

  updateMinDate();
  date.addEventListener('focus', updateMinDate);
  if (requestedService && [...service.options].some((option) => option.value === requestedService)) {
    service.value = requestedService;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateMinDate();
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const read = (name) => fields.get(name).trim();
    for (const name of ['nome', 'cidade', 'bairro', 'endereco']) {
      if (read(name)) continue;
      const field = form.elements[name];
      field.setCustomValidity('Preencha este campo para solicitar a visita.');
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true });
      field.reportValidity();
      return;
    }

    const message = [
      'Olá, Santos Ar Condicionado! Quero solicitar uma visita técnica.',
      '',
      'Nome: ' + read('nome'),
      'Serviço: ' + service.selectedOptions[0].textContent,
      'Quantidade de aparelhos: ' + read('quantidade'),
      'Data de preferência: ' + read('data').split('-').reverse().join('/'),
      'Período de preferência: ' + read('periodo'),
      'Cidade: ' + read('cidade'),
      'Bairro: ' + read('bairro'),
      'Endereço: ' + read('endereco')
    ];

    if (read('detalhes')) message.push('Detalhes: ' + read('detalhes'));
    message.push('', 'Podem me confirmar a disponibilidade e o orçamento?');
    window.location.assign(form.action + '?text=' + encodeURIComponent(message.join('\n')));
  });
}
