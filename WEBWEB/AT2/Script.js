const opcoes = ["pedra", "papel", "tesoura"];

let escolhaUser = prompt("Escolha: pedra, papel ou tesoura").toLowerCase();

let indiceComp = Math.floor(Math.random() * 3);
let escolhaComp = opcoes[indiceComp];

console.log("Você escolheu:", escolhaUser);
console.log("Computador escolheu:", escolhaComp);

if (escolhaUser === escolhaComp) {
  console.log("Empate!");
} 
else if (
  (escolhaUser === "pedra" && escolhaComp === "tesoura") ||
  (escolhaUser === "papel" && escolhaComp === "pedra") ||
  (escolhaUser === "tesoura" && escolhaComp === "papel")
) {
  console.log("Você venceu!");

} 
else if (
  escolhaUser === "pedra" ||
  escolhaUser === "papel" ||
  escolhaUser === "tesoura"
) {
  console.log(" O computador venceu!");
} 
