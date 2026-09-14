const USUARIO_VALIDO = "henrique";
const SENHA_VALIDA = "123456";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageDiv = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  // OBRIGATÓRIO: Impede que o formulário recarregue/dê F5 na página
  event.preventDefault();

  const usuario = usernameInput.value.trim();
  const senha = passwordInput.value;

  if (usuario === USUARIO_VALIDO && senha === SENHA_VALIDA) {
    // Salva a sessão no navegador
    localStorage.setItem("usuarioLogado", usuario);
    
    // REDIRECIONA PARA A TELA DE EDIÇÃO/CONSTRUÇÃO DO SITE
    window.location.href = "editor.html";
  } else {
    messageDiv.textContent = "Usuário ou senha incorretos!";
  }
});