const usuarioLogado = localStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
  window.location.href = "index.html";
}

// Carrega o código que foi salvo anteriormente (se existir)
const codigoSalvo = localStorage.getItem("codigoProdutos");
if (codigoSalvo) {
  document.getElementById("codigoProdutos").value = codigoSalvo;
}

function salvarEIrParaVendas() {
  const codigoDigitado = document.getElementById("codigoProdutos").value;

  try {
    // Testa se o formato do JSON digitado está correto
    JSON.parse(codigoDigitado);

    // Salva o código no navegador
    localStorage.setItem("codigoProdutos", codigoDigitado);

    // REDIRECIONA PARA A PÁGINA DE VENDAS
    window.location.href = "vendas.html";
  } catch (erro) {
    alert("Erro no código! Certifique-se de que o formato do texto/JSON está correto.");
  }
}

function logout() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "index.html";
}