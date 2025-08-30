const numAleatorio = Math.floor(Math.random()* 20) + 1
console.log(numAleatorio)

function ConferirChute() {
  const Chute = Number(document.getElementById("Chute").value);
  const mensagem = document.getElementById("mensagem");
  console.log(ConferirChute)

if (isNaN(Chute) || Chute < 1 || Chute > 20) {
  mensagem.textContent = "Digite um número válido!";
  
}

  if (Chute === numAleatorio) {
    mensagem.textContent = "Parabéns! Você adivinhou o número!";
  } else if (Chute > numAleatorio) {
    mensagem.textContent = "O número é menor!";
  } else {
    mensagem.textContent = "O número é maior!";
  }
}