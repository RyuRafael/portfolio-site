

(function () {

  try {
    var path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a.link').forEach(function(a){
      if (a.getAttribute('href') === path) {
        a.classList.add('active');
      }
    });
  } catch (e) {}

  // Validação simples do formulário
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      status.textContent = ''; // limpa

      var nome = document.getElementById('nome').value.trim();
      var email = document.getElementById('email').value.trim();
      var msg = document.getElementById('mensagem').value.trim();

      //ampos obrigatórios + email 
      if (!nome || !email || !msg) {
        status.textContent = 'Por favor, preencha todos os campos.';
        return;
      }
      //Teste Email 
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        status.textContent = 'Informe um e-mail válido.';
        return;
      }

      // Enviar
      status.textContent = 'Mensagem validada no cliente. Pronto para enviar ao servidor.';
      form.reset();
    });
  }
})();
