// Atividade 2 – Estruturas e Loops (versão formatada e colorida)

// 🌈 Cores no terminal usando códigos ANSI
const reset = "\x1b[0m";
const azul = "\x1b[36m";
const verde = "\x1b[32m";
const amarelo = "\x1b[33m";
const vermelho = "\x1b[31m";
const magenta = "\x1b[35m";

console.log(`${magenta}==============================`);
console.log("      ATIVIDADE 2 - JS");
console.log("==============================\n" + reset);

// --- Condicionais com nota ---
let nota = 65;
console.log(`${azul}--- Situação do Aluno ---${reset}`);

if (nota >= 70) {
  console.log(`${verde}Aprovado${reset}`);
} else if (nota >= 50) {
  console.log(`${amarelo}Recuperação${reset}`);
} else {
  console.log(`${vermelho}Reprovado${reset}`);
}

// --- Switch: nome do mês ---
let mes = 4;
console.log(`\n${azul}--- Nome do Mês ---${reset}`);
switch (mes) {
  case 1: console.log("Janeiro"); break;
  case 2: console.log("Fevereiro"); break;
  case 3: console.log("Março"); break;
  case 4: console.log("Abril"); break;
  case 5: console.log("Maio"); break;
  case 6: console.log("Junho"); break;
  case 7: console.log("Julho"); break;
  case 8: console.log("Agosto"); break;
  case 9: console.log("Setembro"); break;
  case 10: console.log("Outubro"); break;
  case 11: console.log("Novembro"); break;
  case 12: console.log("Dezembro"); break;
  default: console.log("Mês inválido");
}

// --- While: números pares de 0 a 20 ---
console.log(`\n${azul}--- Números Pares de 0 a 20 ---${reset}`);
let i = 0;
while (i <= 20) {
  if (i % 2 === 0) {
    console.log(i);
  }
  i++;
}

// --- For: imprimir array de cidades ---
console.log(`\n${azul}--- Lista de Cidades ---${reset}`);
let cidades = ["Belo Horizonte", "São Paulo", "Rio de Janeiro", "Curitiba"];
for (let cidade of cidades) {
  console.log(cidade);
}

// --- For: números de 10 a 1 (decrescente) ---
console.log(`\n${azul}--- Números de 10 a 1 ---${reset}`);
for (let num = 10; num >= 1; num--) {
  console.log(num);
}

console.log(`\n${magenta}==============================`);
console.log("      FIM DA ATIVIDADE");
console.log("=============================="+reset);
