const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "Modo claro";
  } else {
    botaoTema.textContent = "Modo escuro";
  }
});

const modal = document.getElementById("modal");
const modalFoto = document.getElementById("modal-foto");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescrição = document.getElementById("modal-Descricao");
const botaoFechar = document.getElementById("fechar");
const itensClicaveis = document.getElementById(".Clicavel");

itensClicaveis.onbeforematch(function (item){
  item.addEventListener("click", function () {
    modalFoto.src = item.dataset.foto;
    modalFoto.alt = item.dataset.titulo;
    modalTitulo.textContent = item.dataset.titulo;
    modalDescricao.textContent = item.dataset.descricao;
    modal.classList.add("aberto");
  });
});

botaoFechar.addEventListener("click", function () {
  modal.classList.remove("aberto");
});

modal.addEventListener("click", function (evento) {
  if (evento.target === modal) {
    modal.classList.remove("aberto");
  }
});
