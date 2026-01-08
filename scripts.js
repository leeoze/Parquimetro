// Classe Parquimetro
class Parquimetro {
  constructor() {
    this.tabela = {
      1.00: 30,
      1.75: 60,
      3.00: 120
    };
    this.valorMinimo = 1.00;
    this.valorMaximo = 3.00;
  }

  calcular(valorInserido) {
    if (valorInserido < this.valorMinimo) {
      return { mensagem: "Valor insuficiente", tempo: 0, troco: 0 };
    }

    let tempo = 0;
    let troco = 0;

    if (valorInserido >= this.valorMaximo) {
      tempo = this.tabela[this.valorMaximo];
      troco = valorInserido - this.valorMaximo;
    } else if (valorInserido >= 1.75) {
      tempo = this.tabela[1.75];
      troco = valorInserido - 1.75;
    } else if (valorInserido >= 1.00) {
      tempo = this.tabela[1.00];
      troco = valorInserido - 1.00;
    }

    return { mensagem: "Tempo calculado com sucesso!", tempo, troco };
  }
}

// Interação com a página
document.getElementById("calcular").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("valor").value);
  const parquimetro = new Parquimetro();
  const resultado = parquimetro.calcular(valor);

  const divResultado = document.getElementById("resultado");
  if (resultado.mensagem === "Valor insuficiente") {
    divResultado.innerHTML = `<p class="erro">${resultado.mensagem}</p>`;
  } else {
    divResultado.innerHTML = `
      <p><strong>${resultado.mensagem}</strong></p>
      <p>Tempo de permanência: ${resultado.tempo} minutos</p>
      <p>Troco: R$ ${resultado.troco.toFixed(2)}</p>
    `;
  }
});
