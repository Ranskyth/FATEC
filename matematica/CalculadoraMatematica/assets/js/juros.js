function calcularJurosSimples() {
  const capital = parseFloat(document.getElementById("js-capital").value);
  const taxa = parseFloat(document.getElementById("js-taxa").value);
  const tempo = parseFloat(document.getElementById("js-tempo").value);
  const unidade = document.getElementById("js-unidade").value;

  if (!validateInputs(capital, taxa, tempo)) {
    mostrarResultado(
      "js-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (capital < 0 || taxa < 0 || tempo < 0) {
    mostrarResultado(
      "js-resultado",
      "Erro",
      "Os valores não podem ser negativos",
      "error",
    );
    return;
  }

  const taxaDecimal = taxa / 100;
  const juros = capital * taxaDecimal * tempo;
  const montante = capital + juros;

  const html = `
    <p><strong>Capital (C):</strong> R$ ${formatarNumero(capital)}</p>
    <p><strong>Taxa (i):</strong> ${formatarNumero(taxa)}% ao ${unidade}</p>
    <p><strong>Tempo (t):</strong> ${tempo} ${unidade}(es)</p>
    <p><strong>Juros (J):</strong> R$ ${formatarNumero(juros)}</p>
    <p><strong>Montante (M):</strong> R$ ${formatarNumero(montante)}</p>
  `;

  const operacao = `Juros Simples: C=${capital}, i=${taxa}%, t=${tempo}`;
  adicionarAoHistorico(
    operacao,
    `Juros: R$ ${formatarNumero(juros)}, Montante: R$ ${formatarNumero(montante)}`,
  );

  mostrarResultado("js-resultado", "Juros Simples Calculado", html);
}

function calcularJurosCompostos() {
  const capital = parseFloat(document.getElementById("jc-capital").value);
  const taxa = parseFloat(document.getElementById("jc-taxa").value);
  const tempo = parseFloat(document.getElementById("jc-tempo").value);
  const unidade = document.getElementById("jc-unidade").value;

  if (!validateInputs(capital, taxa, tempo)) {
    mostrarResultado(
      "jc-resultado",
      "Erro",
      "Valores inválidos ou incompletos",
      "error",
    );
    return;
  }

  if (capital < 0 || taxa < 0 || tempo < 0) {
    mostrarResultado(
      "jc-resultado",
      "Erro",
      "Os valores não podem ser negativos",
      "error",
    );
    return;
  }

  const taxaDecimal = taxa / 100;
  const montante = capital * Math.pow(1 + taxaDecimal, tempo);
  const juros = montante - capital;

  const html = `
    <p><strong>Capital (C):</strong> R$ ${formatarNumero(capital)}</p>
    <p><strong>Taxa (i):</strong> ${formatarNumero(taxa)}% ao ${unidade}</p>
    <p><strong>Tempo (t):</strong> ${tempo} ${unidade}(es)</p>
    <p><strong>Juros (J):</strong> R$ ${formatarNumero(juros)}</p>
    <p><strong>Montante (M):</strong> R$ ${formatarNumero(montante)}</p>
    <p style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); color: var(--text-muted);">
      <strong>Fórmula:</strong> M = C × (1 + i)^t
    </p>
  `;

  const operacao = `Juros Compostos: C=${capital}, i=${taxa}%, t=${tempo}`;
  adicionarAoHistorico(
    operacao,
    `Juros: R$ ${formatarNumero(juros)}, Montante: R$ ${formatarNumero(montante)}`,
  );

  mostrarResultado("jc-resultado", "Juros Compostos Calculado", html);
}
