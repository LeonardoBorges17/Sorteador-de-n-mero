// Selecionando os elementos
const amountInput = document.getElementById("amount");
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const repeatCheckbox = document.getElementById("repeat");
const drawButton = document.getElementById("draw");
const generator = document.getElementById("generator");
const result = document.getElementById("result");
const drawResults = document.querySelector("#drawResults div");
const drawRepeat = document.getElementById("drawRepeat");

// Bloqueia qualquer caractere que não seja número
function blockNonNumeric(e) {
  const allowed = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Tab",
  ];
  if (allowed.includes(e.key)) return;
  if (!/^\d$/.test(e.key)) e.preventDefault();
}

[amountInput, fromInput, toInput].forEach((input) => {
  input.addEventListener("keydown", blockNonNumeric);
  input.addEventListener("paste", (e) => e.preventDefault());
});

// amount: apenas 1 dígito, valor entre 1 e 3
amountInput.addEventListener("input", () => {
  if (amountInput.value.length > 1) {
    amountInput.value = amountInput.value.slice(0, 1);
  }
  const v = parseInt(amountInput.value);
  if (!isNaN(v)) {
    if (v > 3) amountInput.value = "3";
    if (v < 1) amountInput.value = "1";
  }
});

// from e to: máximo 100
fromInput.addEventListener("input", () => {
  const v = parseInt(fromInput.value);
  if (!isNaN(v) && v > 100) fromInput.value = "100";
});

toInput.addEventListener("input", () => {
  const v = parseInt(toInput.value);
  if (!isNaN(v) && v > 100) toInput.value = "100";
});


// Contador de sorteios
let contadorSorteios = 1;

const contadorSorteio = document.getElementById("contadorSorteio");

// Função principal do sorteio
function sortear() {
  const amount = parseInt(amountInput.value);
  const from = parseInt(fromInput.value);
  const to = parseInt(toInput.value);
  const noRepeat = repeatCheckbox.checked;

  // Validações
  if (isNaN(amount) || amount < 1 || amount > 3) {
    alert("Informe a quantidade de sorteios: 1, 2 ou 3.");
    return;
  }

  if (isNaN(from) || from < 0 || from > 100) {
    alert("Informe um valor inicial válido (0 a 100).");
    return;
  }

  if (isNaN(to) || to < 0 || to > 100) {
    alert("Informe um valor final válido (0 a 100).");
    return;
  }

  if (to <= from) {
    alert("O valor final deve ser maior que o valor inicial.");
    return;
  }

  const totalNumbers = to - from + 1;

  if (noRepeat && totalNumbers < amount) {
    alert(
      `Intervalo insuficiente para ${amount} sorteio(s) sem repetição.\n` +
        `O intervalo de ${from} a ${to} possui apenas ${totalNumbers} número(s) único(s).`,
    );
    return;
  }

  // Limpa resultados anteriores
  drawResults.innerHTML = "";

  drawButton.disabled = true;
  drawRepeat.disabled = true;

  // Sortear
  const pool = [];
  for (let i = from; i <= to; i++) pool.push(i);

  const results = [];
  const used = new Set();

  for (let i = 0; i < amount; i++) {
    let num;
    if (!noRepeat) {
      num = pool[Math.floor(Math.random() * pool.length)];
    } else {
      const available = pool.filter((n) => !used.has(n));
      num = available[Math.floor(Math.random() * available.length)];
      used.add(num);
    }
    results.push(num);
  }

  let index = 0;

  const intervalo = setInterval(() => {
    if (index >= results.length) {
      clearInterval(intervalo);

      drawButton.disabled = false;
      drawRepeat.disabled = false;

      return;
    }

    const span = document.createElement("span");
    span.textContent = results[index];

    if (amount === 1) {
      span.classList.add("animando-centro");
    } else if (amount === 2) {
      span.classList.add(index === 0 ? "animando-esquerda" : "animando-centro");
    } else if (amount === 3) {
      if (index === 0) span.classList.add("animando-esquerda");
      if (index === 1) span.classList.add("animando-centro");
      if (index === 2) span.classList.add("animando-direita");
    }

    drawResults.appendChild(span);

    index++;
  }, 1500);

  // Trocando o display ao sortear
  generator.style.display = "none";
  result.style.display = "flex";
}

// Chamando a function para sortear pela primeira vez ou sortear novamente
drawButton.addEventListener("click", sortear);
drawRepeat.addEventListener("click", () => {
  contadorSorteios++;

  contadorSorteio.textContent = `${contadorSorteios}° Resultado`;

  sortear()
})
