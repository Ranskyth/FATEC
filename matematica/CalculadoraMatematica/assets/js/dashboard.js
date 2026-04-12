function atualizarDashboard() {
  const lista = document.getElementById("dashboard-historico");
  if (!lista) return;

  const ultimos = historico.slice(0, 5);

  if (ultimos.length === 0) {
    lista.innerHTML =
      '<p style="color: var(--text-muted); text-align: center;">Nenhum cálculo realizado ainda</p>';
  } else {
    lista.innerHTML = ultimos
      .map(
        (item) => `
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

  document.getElementById("total-calculos").textContent = historico.length;

  if (ultimos.length > 0) {
    document.getElementById("ultima-categoria").textContent =
      ultimos[0].operacao;
    document.getElementById("ultima-hora").textContent = ultimos[0].hora;
  } else {
    document.getElementById("ultima-categoria").textContent = "—";
    document.getElementById("ultima-hora").textContent =
      "Ao abrir a calculadora";
  }
}

function irParaHistoricoCompleto() {
  window.location.href = "juros.html";
}

window.addEventListener("historicoAtualizado", atualizarDashboard);
document.addEventListener("DOMContentLoaded", atualizarDashboard);
