(function () {
  // 1. Lógica del carrusel automático cada 2.5 segundos
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('opacity-100', i === current);
      slide.classList.toggle('opacity-0', i !== current);
      slide.classList.toggle('pointer-events-none', i !== current);
    });
  }

  function restartAuto() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 2500);
  }

  document.getElementById('slide-prev').addEventListener('click', () => {
    showSlide(current - 1);
    restartAuto();
  });

  document.getElementById('slide-next').addEventListener('click', () => {
    showSlide(current + 1);
    restartAuto();
  });

  restartAuto();

  // 2. Función que guarda la sesión y redirige automáticamente a intranet.html
  function iniciarSesionYRedirigir(datosEstudiante) {
    localStorage.setItem('amazon_blog_student', JSON.stringify(datosEstudiante));
    window.location.href = 'intranet.html';
  }

  // Evento al enviar el formulario de Login
  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const student = {
      fullName: document.getElementById('st-name').value.trim(),
      email: document.getElementById('st-email').value.trim(),
      code: document.getElementById('st-code').value.trim(),
      career: document.getElementById('st-career').value
    };
    iniciarSesionYRedirigir(student);
  });

  // Botón de acceso rápido en Modo Demo
  document.getElementById('btn-demo').addEventListener('click', function () {
    iniciarSesionYRedirigir({
      fullName: 'María Fernanda Quispe Huamán',
      email: 'mquispe@unifslb.edu.pe',
      code: '2026104582',
      career: document.getElementById('st-career').value || 'Ingeniería Civil'
    });
  });
})();