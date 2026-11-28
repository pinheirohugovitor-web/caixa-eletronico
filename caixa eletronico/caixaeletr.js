// ===== CAIXA ELETRONICO =====

let saldo = 1000;
let opcao = null;

// ---------- Elementos da tela ----------
const telaMenu = document.getElementById("telaMenu");
const telaValor = document.getElementById("telaValor");
const tituloValor = document.getElementById("tituloValor");
const inputValor = document.getElementById("valor");
const blocoSaldo = document.getElementById("blocoSaldo");
const spanSaldo = document.getElementById("saldo");
const mensagem = document.getElementById("mensagem");

// ---------- Funções de apoio ----------
function formatar(numero) {
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function atualizarSaldo() {
  spanSaldo.textContent = saldo.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.dataset.tipo = tipo;
}

function limparMensagem() {
  mensagem.textContent = "";
  delete mensagem.dataset.tipo;
}

function mostrarMenu() {
  telaValor.hidden = true;
  telaMenu.hidden = false;
  inputValor.value = "";
  opcao = null;
}

function mostrarEntradaValor() {
  telaMenu.hidden = true;
  telaValor.hidden = false;
  inputValor.value = "";
  inputValor.focus();
}

// ---------- Escolha da opção ----------
function escolherOpcao(numero) {
  opcao = numero;
  limparMensagem();

  if (opcao === 1) {
    atualizarSaldo();
    blocoSaldo.hidden = false;
    mostrarMensagem(`O seu saldo atual é de ${formatar(saldo)}`, "info");
  } else if (opcao === 2) {
    blocoSaldo.hidden = true;
    tituloValor.textContent = "Quanto gostaria de sacar:";
    mostrarEntradaValor();
  } else if (opcao === 3) {
    blocoSaldo.hidden = true;
    tituloValor.textContent = "Quanto gostaria de depositar:";
    mostrarEntradaValor();
  } else {
    mostrarMensagem("[ERRO] Verifique as informações e tente novamente!", "erro");
  }
}

// ---------- Confirmar saque ou depósito ----------
function confirmar() {
  const valor = Number(inputValor.value);

  if (opcao === 2) {
    if (!(valor > 0)) {
      mostrarMensagem("[ERRO] O valor do saque deve ser maior que zero!", "erro");
    } else if (valor > saldo) {
      mostrarMensagem("Saldo insuficiente!", "erro");
    } else {
      saldo = saldo - valor;
      atualizarSaldo();
      blocoSaldo.hidden = false;
      mostrarMensagem(
        `Saque no valor de ${formatar(valor)} realizado com sucesso. Seu saldo atual é de ${formatar(saldo)}`,
        "sucesso"
      );
      mostrarMenu();
    }
  } else if (opcao === 3) {
    if (!(valor > 0)) {
      mostrarMensagem("[ERRO] Valor inválido! O depósito deve ser maior que zero.", "erro");
    } else {
      saldo = saldo + valor;
      atualizarSaldo();
      blocoSaldo.hidden = false;
      mostrarMensagem(
        `Depósito no valor de ${formatar(valor)} realizado com sucesso. Seu saldo atual é de ${formatar(saldo)}`,
        "sucesso"
      );
      mostrarMenu();
    }
  } else {
    mostrarMensagem("[ERRO] Verifique as informações e tente novamente!", "erro");
  }
}

// ---------- Eventos ----------
document.querySelectorAll("[data-opcao]").forEach((botao) => {
  botao.addEventListener("click", () => escolherOpcao(Number(botao.dataset.opcao)));
});

document.getElementById("confirmar").addEventListener("click", confirmar);

document.getElementById("cancelar").addEventListener("click", () => {
  limparMensagem();
  mostrarMenu();
});

inputValor.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") confirmar();
});

// Teclado numérico da máquina
document.querySelectorAll("[data-tecla]").forEach((tecla) => {
  tecla.addEventListener("click", () => {
    if (telaValor.hidden) return; // só funciona na tela de valor

    const acao = tecla.dataset.tecla;

    if (acao === "limpar") {
      inputValor.value = "";
    } else if (acao === "apagar") {
      inputValor.value = inputValor.value.slice(0, -1);
    } else {
      inputValor.value += acao;
    }
  });
});

atualizarSaldo();
