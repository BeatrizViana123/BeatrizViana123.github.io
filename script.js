// 1. Alternância de Tema (Claro / Escuro) com memória no navegador
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
htmlEl.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  htmlEl.setAttribute('data-theme', nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
});

// 2. Botão de Copiar E-mail com um clique
const copyBtn = document.getElementById('copy-email');
const feedback = document.getElementById('copy-feedback');

copyBtn.addEventListener('click', () => {
  const email = copyBtn.getAttribute('data-email');
  navigator.clipboard.writeText(email).then(() => {
    feedback.classList.add('show');
    setTimeout(() => feedback.classList.remove('show'), 2500);
  });
});

// 3. Animação de entrada suave ao rolar a página (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 4. Galeria de Telas (Smart Garden)
const smartGardenPhotos = [
  { src: 'smart-garden/boas-vindas.jpg', caption: 'Tela de boas-vindas' },
  { src: 'smart-garden/login.png', caption: 'Autenticação e login' },
  { src: 'smart-garden/cadastro.png', caption: 'Cadastro de novo usuário' },
  { src: 'smart-garden/visao-geral.png', caption: 'Visão geral e painel principal' },
  { src: 'smart-garden/minhas-plantas.png', caption: 'Listagem de plantas monitoradas' },
  { src: 'smart-garden/detalhes.png', caption: 'Detalhes e métricas da planta' },
  { src: 'smart-garden/scan.png', caption: 'Leitura e conexão com sensores' },
  { src: 'smart-garden/notificacoes.png', caption: 'Alertas e notificações em tempo real' }
];

const modal = document.getElementById('gallery-modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const modalCounter = document.getElementById('modal-counter');
let currentIdx = 0;

function updateModal() {
  const item = smartGardenPhotos[currentIdx];
  modalImg.src = item.src;
  modalCaption.textContent = item.caption;
  modalCounter.textContent = `${currentIdx + 1} / ${smartGardenPhotos.length}`;
}

document.querySelector('[data-open-gallery="smart-garden"]')?.addEventListener('click', () => {
  currentIdx = 0;
  updateModal();
  modal.classList.add('open');
});

document.getElementById('prev-img')?.addEventListener('click', () => {
  currentIdx = (currentIdx - 1 + smartGardenPhotos.length) % smartGardenPhotos.length;
  updateModal();
});

document.getElementById('next-img')?.addEventListener('click', () => {
  currentIdx = (currentIdx + 1) % smartGardenPhotos.length;
  updateModal();
});

document.querySelector('.modal-close')?.addEventListener('click', () => modal.classList.remove('open'));
modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

document.addEventListener('keydown', (e) => {
  if (!modal?.classList.contains('open')) return;
  if (e.key === 'Escape') modal.classList.remove('open');
  if (e.key === 'ArrowLeft') document.getElementById('prev-img')?.click();
  if (e.key === 'ArrowRight') document.getElementById('next-img')?.click();
});