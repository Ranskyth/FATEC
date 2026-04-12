let historico = [];

function initializeApp() {
  loadHistoricoFromStorage();
  atualizarHistorico();
}

function loadHistoricoFromStorage() {
  const stored = localStorage.getItem("calculadora_historico");
  if (stored) {
    try {
      historico = JSON.parse(stored);
    } catch (e) {
      historico = [];
    }
  }
}

function saveHistoricoToStorage() {
  localStorage.setItem("calculadora_historico", JSON.stringify(historico));
}

function toggleTab(tabId) {
  const tabs = document.querySelectorAll(".tab-content");
  const buttons = document.querySelectorAll(".tab-btn");

  tabs.forEach((tab) => {
    tab.classList.remove("active");
  });

  buttons.forEach((btn) => {
    btn.classList.remove("active");
  });

  document.getElementById(tabId).classList.add("active");
  event.target.classList.add("active");
}

function mostrarResultado(elementId, titulo, conteudo, tipo = "success") {
  const elem = document.getElementById(elementId);
  elem.innerHTML = `<h3>${titulo}</h3>${conteudo}`;
  elem.classList.add("show");
  elem.classList.remove("error", "success");
  if (tipo === "error") {
    elem.classList.add("error");
  } else {
    elem.classList.add("success");
  }
}

function adicionarAoHistorico(operacao, resultado) {
  const data = new Date();
  const hora = data.toLocaleTimeString("pt-BR");

  historico.unshift({
    operacao: operacao,
    resultado: resultado,
    hora: hora,
  });

  if (historico.length > 50) {
    historico.pop();
  }

  saveHistoricoToStorage();
  atualizarHistorico();
  notificarDashboard();
}

function notificarDashboard() {
  const event = new CustomEvent("historicoAtualizado", {
    detail: { historico },
  });
  window.dispatchEvent(event);
}

function atualizarHistorico() {
  const lista = document.getElementById("historico-list");
  if (!lista) return;

  if (historico.length === 0) {
    lista.innerHTML =
      '<p style="color: var(--text-muted); text-align: center;">Nenhum cálculo realizado</p>';
    return;
  }

  lista.innerHTML = historico
    .map(
      (item, index) => `
    <div class="historico-item">
      <strong>${item.operacao}</strong>
      <br>
      <small>${item.resultado}</small>
      <br>
      <small style="opacity: 0.7;">${item.hora}</small>
    </div>
  `,
    )
    .join("");
}

function limparHistorico() {
  if (confirm("Tem certeza que deseja limpar o histórico?")) {
    historico = [];
    saveHistoricoToStorage();
    atualizarHistorico();
    notificarDashboard();
  }
}

function formatarNumero(num) {
  return num.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function validateInputs(...inputs) {
  for (let input of inputs) {
    const value = parseFloat(input);
    if (isNaN(value) || !isFinite(value)) {
      return false;
    }
  }
  return true;
}

document.addEventListener("DOMContentLoaded", initializeApp);
