const waToggle = document.getElementById('wa-toggle');
const waChat   = document.getElementById('wa-chat');
const waSend   = document.getElementById('wa-send');
const waText   = document.getElementById('wa-text');

const phone = '5216181234567'; // TU NÚMERO REAL

// Detectar sección
let sectionMessage = 'Quiero información general sobre impresión 3D.';

if (window.location.hash.includes('services')) {
  sectionMessage = 'Quiero cotizar un servicio de impresión 3D.';
}
if (window.location.hash.includes('quote')) {
  sectionMessage = 'Quiero cotizar un proyecto 3D.';
}

// Abrir / cerrar chat
waToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  waChat.classList.toggle('show');
  waText.value = sectionMessage;
});

// Enviar mensaje
waSend.addEventListener('click', () => {
  const msg = waText.value.trim();
  if (!msg) return;

  const finalMessage = `Hola PrintLabs 👋\n\n${msg}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;
  window.open(url, '_blank');
});

// Cerrar al click fuera
document.addEventListener('click', () => {
  waChat.classList.remove('show');
});
// Guardar mensaje
waText.addEventListener('input', () => {
  localStorage.setItem('wa-message', waText.value);
});

// Recuperar mensaje
const savedMessage = localStorage.getItem('wa-message');
if (savedMessage) {
  waText.value = savedMessage;
}
