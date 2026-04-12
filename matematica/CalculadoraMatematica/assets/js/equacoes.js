function resolverEquacao1Grau() {
  const a = parseFloat(document.getElementById("eq1-a").value);
  const b = parseFloat(document.getElementById("eq1-b").value);

  if (!validateInputs(a, b)) {
    mostrarResultado(
      "eq1-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (a === 0) {
    mostrarResultado(
      "eq1-resultado",
      "Erro",
      "O coeficiente a não pode ser zero",
      "error",
    );
    return;
  }

  const x = -b / a;

  const html = `
    <p><strong>Equação:</strong> ${a}x + ${b} = 0</p>
    <p><strong>Solução:</strong> x = ${formatarNumero(x)}</p>
    <p style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); color: var(--text-muted);">
      <strong>Cálculo:</strong> x = -${b}/${a} = ${formatarNumero(x)}
    </p>
  `;

  const operacao = `Equação 1º Grau: ${a}x + ${b} = 0`;
  adicionarAoHistorico(operacao, `x = ${formatarNumero(x)}`);

  mostrarResultado("eq1-resultado", "Solução Encontrada", html);
}

function resolverEquacao2Grau() {
  const a = parseFloat(document.getElementById("eq2-a").value);
  const b = parseFloat(document.getElementById("eq2-b").value);
  const c = parseFloat(document.getElementById("eq2-c").value);

  if (!validateInputs(a, b, c)) {
    mostrarResultado(
      "eq2-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (a === 0) {
    mostrarResultado(
      "eq2-resultado",
      "Erro",
      "O coeficiente a não pode ser zero",
      "error",
    );
    return;
  }

  const delta = b * b - 4 * a * c;

  let html = `
    <p><strong>Equação:</strong> ${a}x² + ${b}x + ${c} = 0</p>
    <p><strong>Delta (Δ):</strong> ${formatarNumero(delta)}</p>
  `;

  if (delta < 0) {
    html += `<p style="color: var(--warning);"><strong>Resultado:</strong> Sem raízes reais (Δ < 0)</p>`;
    const operacao = `Equação 2º Grau: ${a}x² + ${b}x + ${c} = 0`;
    adicionarAoHistorico(
      operacao,
      `Sem raízes reais (Δ = ${formatarNumero(delta)})`,
    );
  } else if (delta === 0) {
    const x = -b / (2 * a);
    html += `
      <p><strong>Raiz Dupla:</strong></p>
      <p>x = ${formatarNumero(x)}</p>
    `;
    const operacao = `Equação 2º Grau: ${a}x² + ${b}x + ${c} = 0`;
    adicionarAoHistorico(operacao, `Raiz dupla: x = ${formatarNumero(x)}`);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    html += `
      <p><strong>Raízes:</strong></p>
      <p>x₁ = ${formatarNumero(x1)}</p>
      <p>x₂ = ${formatarNumero(x2)}</p>
    `;
    const operacao = `Equação 2º Grau: ${a}x² + ${b}x + ${c} = 0`;
    adicionarAoHistorico(
      operacao,
      `x₁ = ${formatarNumero(x1)}, x₂ = ${formatarNumero(x2)}`,
    );
  }

  html += `
    <p style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); color: var(--text-muted);">
      <strong>Fórmula:</strong> x = (-b ± √Δ) / 2a
    </p>
  `;

  mostrarResultado("eq2-resultado", "Solução Encontrada", html);
}
