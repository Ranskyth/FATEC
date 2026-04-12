function resolverInequacao1Grau() {
  const a = parseFloat(document.getElementById("ineq1-a").value);
  const b = parseFloat(document.getElementById("ineq1-b").value);
  const op = document.getElementById("ineq1-op").value;

  if (!validateInputs(a, b)) {
    mostrarResultado(
      "ineq1-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (a === 0) {
    mostrarResultado(
      "ineq1-resultado",
      "Erro",
      "O coeficiente a não pode ser zero",
      "error",
    );
    return;
  }

  let solucao, intervalo;

  if (a > 0) {
    const x = -b / a;
    if (op === ">") {
      solucao = `x > ${formatarNumero(x)}`;
      intervalo = `(${formatarNumero(x)}, +∞)`;
    } else if (op === "<") {
      solucao = `x < ${formatarNumero(x)}`;
      intervalo = `(-∞, ${formatarNumero(x)})`;
    } else if (op === ">=") {
      solucao = `x ≥ ${formatarNumero(x)}`;
      intervalo = `[${formatarNumero(x)}, +∞)`;
    } else if (op === "<=") {
      solucao = `x ≤ ${formatarNumero(x)}`;
      intervalo = `(-∞, ${formatarNumero(x)}]`;
    }
  } else {
    const x = -b / a;
    if (op === ">") {
      solucao = `x < ${formatarNumero(x)}`;
      intervalo = `(-∞, ${formatarNumero(x)})`;
    } else if (op === "<") {
      solucao = `x > ${formatarNumero(x)}`;
      intervalo = `(${formatarNumero(x)}, +∞)`;
    } else if (op === ">=") {
      solucao = `x ≤ ${formatarNumero(x)}`;
      intervalo = `(-∞, ${formatarNumero(x)}]`;
    } else if (op === "<=") {
      solucao = `x ≥ ${formatarNumero(x)}`;
      intervalo = `[${formatarNumero(x)}, +∞)`;
    }
  }

  const html = `
    <p><strong>Inequação:</strong> ${a}x + ${b} ${op} 0</p>
    <p><strong>Solução:</strong> ${solucao}</p>
    <p><strong>Intervalo:</strong> ${intervalo}</p>
  `;

  const operacao = `Inequação 1º Grau: ${a}x + ${b} ${op} 0`;
  adicionarAoHistorico(operacao, solucao);

  mostrarResultado("ineq1-resultado", "Solução Encontrada", html);
}

function resolverInequacao2Grau() {
  const a = parseFloat(document.getElementById("ineq2-a").value);
  const b = parseFloat(document.getElementById("ineq2-b").value);
  const c = parseFloat(document.getElementById("ineq2-c").value);
  const op = document.getElementById("ineq2-op").value;

  if (!validateInputs(a, b, c)) {
    mostrarResultado(
      "ineq2-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (a === 0) {
    mostrarResultado(
      "ineq2-resultado",
      "Erro",
      "O coeficiente a não pode ser zero",
      "error",
    );
    return;
  }

  const delta = b * b - 4 * a * c;

  let html = `
    <p><strong>Inequação:</strong> ${a}x² + ${b}x + ${c} ${op} 0</p>
    <p><strong>Delta (Δ):</strong> ${formatarNumero(delta)}</p>
  `;

  if (delta < 0) {
    let solucao;
    if ((a > 0 && op === ">") || (a > 0 && op === ">=")) {
      solucao = "x ∈ ℝ (todos os reais)";
    } else if ((a > 0 && op === "<") || (a > 0 && op === "<=")) {
      solucao = "x ∈ ∅ (conjunto vazio)";
    } else if ((a < 0 && op === "<") || (a < 0 && op === "<=")) {
      solucao = "x ∈ ℝ (todos os reais)";
    } else {
      solucao = "x ∈ ∅ (conjunto vazio)";
    }
    html += `<p><strong>Solução:</strong> ${solucao}</p>`;
    const operacao = `Inequação 2º Grau: ${a}x² + ${b}x + ${c} ${op} 0`;
    adicionarAoHistorico(operacao, solucao);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);

    const menor = Math.min(x1, x2);
    const maior = Math.max(x1, x2);

    let solucao;
    if (a > 0) {
      if (op === ">" || op === ">=") {
        solucao = `x ${op} ${formatarNumero(menor)} ou x ${op} ${formatarNumero(maior)}`;
      } else {
        solucao = `${formatarNumero(menor)} ${op} x ${op} ${formatarNumero(maior)}`;
      }
    } else {
      if (op === "<" || op === "<=") {
        solucao = `x ${op} ${formatarNumero(menor)} ou x ${op} ${formatarNumero(maior)}`;
      } else {
        solucao = `${formatarNumero(menor)} ${op} x ${op} ${formatarNumero(maior)}`;
      }
    }

    html += `
      <p><strong>Raízes:</strong> x₁ = ${formatarNumero(x1)}, x₂ = ${formatarNumero(x2)}</p>
      <p><strong>Solução:</strong> ${solucao}</p>
    `;

    const operacao = `Inequação 2º Grau: ${a}x² + ${b}x + ${c} ${op} 0`;
    adicionarAoHistorico(operacao, solucao);
  }

  mostrarResultado("ineq2-resultado", "Solução Encontrada", html);
}
