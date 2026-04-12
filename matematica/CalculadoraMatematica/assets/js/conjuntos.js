function parseConjunto(str) {
  return str
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item);
}

function removerDuplicatas(arr) {
  return [...new Set(arr)];
}

function uniao(a, b) {
  return removerDuplicatas([...a, ...b]);
}

function interseccao(a, b) {
  return a.filter((item) => b.includes(item));
}

function diferenca(a, b) {
  return a.filter((item) => !b.includes(item));
}

function operarConjuntos() {
  const strA = document.getElementById("conj-a").value;
  const strB = document.getElementById("conj-b").value;
  const operacao = document.getElementById("conj-op").value;

  if (!strA || !strB) {
    mostrarResultado(
      "conj-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  const conjuntoA = parseConjunto(strA);
  const conjuntoB = parseConjunto(strB);

  let resultado, nomeOp, simbolo;

  if (operacao === "uniao") {
    resultado = uniao(conjuntoA, conjuntoB);
    nomeOp = "União";
    simbolo = "∪";
  } else if (operacao === "interseccao") {
    resultado = interseccao(conjuntoA, conjuntoB);
    nomeOp = "Interseção";
    simbolo = "∩";
  } else if (operacao === "diferenca") {
    resultado = diferenca(conjuntoA, conjuntoB);
    nomeOp = "Diferença";
    simbolo = "-";
  } else if (operacao === "complemento") {
    resultado = diferenca([...conjuntoA, ...conjuntoB], conjuntoA);
    nomeOp = "Complemento";
    simbolo = "'";
  }

  const html = `
    <p><strong>Conjunto A:</strong> {${conjuntoA.join(", ")}}</p>
    <p><strong>Conjunto B:</strong> {${conjuntoB.join(", ")}}</p>
    <p><strong>${nomeOp} (${simbolo}):</strong> {${resultado.join(", ") || "∅"}}</p>
    <p style="margin-top: 1rem; color: var(--text-muted);">
      <strong>Quantidade de elementos:</strong> ${resultado.length}
    </p>
  `;

  const descricao = `A ${simbolo} B = {${resultado.join(", ") || "∅"}}`;
  const operacaoStr = `Conjuntos: ${nomeOp}`;
  adicionarAoHistorico(operacaoStr, descricao);

  mostrarResultado("conj-resultado", nomeOp, html);
}
