
/* ---------- Seleção de elementos ---------- */
const btnHamburger = document.getElementById('btn-hamburger');
const nav = document.getElementById('main-nav');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const contactForm = document.getElementById('contactForm');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const textareaMsg = document.getElementById('mensagem');

const errorNome = document.getElementById('error-nome');
const errorEmail = document.getElementById('error-email');
const errorMensagem = document.getElementById('error-mensagem');

const modal = document.getElementById('modal-success');
const closeModalBtn = document.getElementById('close-modal');

const anoSpan = document.getElementById('ano');

/* ---------- Inicialização ---------- */
anoSpan.textContent = new Date().getFullYear();

/* ---------- Menu mobile toggle ---------- */
btnHamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  const expanded = nav.classList.contains('open');
  btnHamburger.setAttribute('aria-expanded', expanded);
});

/* Fecha menu ao clicar em um link (boa prática para SPA) */
document.querySelectorAll('#main-nav a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    btnHamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Tema claro / escuro ---------- */
/* Salva preferência no localStorage para persistir entre visitas */
const THEME_KEY = 'portfolio-theme';
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) {
  body.classList.toggle('dark', savedTheme === 'dark');
  body.classList.toggle('light', savedTheme === 'light');
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else {
  // detectar preferência do sistema (opcional)
  body.classList.add('light');
}
themeToggle.addEventListener('click', () => {
  const isDark = body.classList.toggle('dark');
  body.classList.toggle('light', !isDark);
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

/* ---------- Validação do formulário ---------- */
/* Função utilitária: valida formato de e-mail */
function validarEmail(email) {
  // Regex simples para verificar user@dominio.xyz — atende requisitos da atividade
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Limpa mensagens de erro */
function limparErros() {
  errorNome.textContent = '';
  errorEmail.textContent = '';
  errorMensagem.textContent = '';
}

/* Simulação de envio: exibe modal e limpa campos */
function simularEnvio() {
  // limpar campos
  contactForm.reset();
  // abrir modal
  modal.setAttribute('aria-hidden', 'false');
}

/* Fechar modal */
closeModalBtn.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
});

/* Fechar modal ao clicar fora do conteúdo */
modal.addEventListener('click', (ev) => {
  if (ev.target === modal) {
    modal.setAttribute('aria-hidden', 'true');
  }
});

/* Submit handler */
contactForm.addEventListener('submit', (ev) => {
  ev.preventDefault(); // evita envio real (sem backend)
  limparErros();

  let valido = true;

  if (!inputNome.value.trim()) {
    errorNome.textContent = 'Por favor informe seu nome.';
    valido = false;
  }

  if (!inputEmail.value.trim()) {
    errorEmail.textContent = 'Por favor informe seu e-mail.';
    valido = false;
  } else if (!validarEmail(inputEmail.value.trim())) {
    errorEmail.textContent = 'Formato de e-mail inválido. Ex: usuario@dominio.com';
    valido = false;
  }

  if (!textareaMsg.value.trim()) {
    errorMensagem.textContent = 'Por favor escreva uma mensagem.';
    valido = false;
  }

  if (!valido) {
    // foco no primeiro erro encontrado
    const firstError = document.querySelector('.error:not(:empty)');
    if (firstError) {
      firstError.previousElementSibling?.focus();
    }
    return;
  }

  // Se chegou aqui, o formulário é válido — simular envio
  simularEnvio();
});

/* Botão limpar */
document.getElementById('btn-reset').addEventListener('click', () => {
  contactForm.reset();
  limparErros();
});

/* Validação instantânea opcional (melhora UX) */
inputEmail.addEventListener('input', () => {
  if (inputEmail.value && !validarEmail(inputEmail.value)) {
    errorEmail.textContent = 'Formato inválido.';
  } else {
    errorEmail.textContent = '';
  }
});
