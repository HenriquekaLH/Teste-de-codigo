const formulario = document.getElementById("formulario");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

const emailCorreto = "hs6141730@gmail.com";
const senhaCorreta = "123456";

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = campoEmail.value.trim().toLowerCase();
  const senha = campoSenha.value;

  if (email === "" || senha === "") {
    mensagem.textContent = "Preencha todos os campos.";
    mensagem.style.color = "red";
  } else if (email === emailCorreto && senha === senhaCorreta) {
    mensagem.textContent = "Login realizado com sucesso!";
    mensagem.style.color = "green";

    setTimeout(function () {
      window.location.href = "portfolio.html";
    }, 1000);
  } else {
    mensagem.textContent = "E-mail ou senha incorretos.";
    mensagem.style.color = "red";
  }
});
