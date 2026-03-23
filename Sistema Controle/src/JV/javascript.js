window.onload = function () {
  const lista = document.getElementById("listaTarefas");
  const anotacoes = document.getElementById("anotacoes");

  function salvarTarefas() {
    const tarefas = [];
    lista.querySelectorAll("li").forEach(li => {
      tarefas.push({
        texto: li.querySelector("span").textContent,
        concluida: li.classList.contains("concluida")
      });
    });
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }

  function criarTarefa(texto, concluida) {
    const li = document.createElement("li");

    if (concluida) li.classList.add("concluida");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = concluida;

    checkbox.onchange = () => {
      li.classList.toggle("concluida");
      salvarTarefas();
    };

    const span = document.createElement("span");
    span.textContent = texto;

    const botao = document.createElement("button");
    botao.textContent = "X";
    botao.onclick = () => {
      li.remove();
      salvarTarefas();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(botao);

    lista.appendChild(li);
  }

  // botão adicionar
  window.adicionarTarefa = function () {
    const input = document.getElementById("novaTarefa");
    const texto = input.value.trim();
    if (texto === "") return;

    criarTarefa(texto, false);
    input.value = "";
    salvarTarefas();
  };

  // carregar tarefas
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas")) || [];
  tarefasSalvas.forEach(t => criarTarefa(t.texto, t.concluida));

  // anotações
  anotacoes.value = localStorage.getItem("anotacoes") || "";
  anotacoes.addEventListener("input", () => {
    localStorage.setItem("anotacoes", anotacoes.value);
  });

  // data atual
  const dataAtual = document.getElementById("dataAtual");
  if (dataAtual) {
    dataAtual.textContent = new Date().toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }
};
