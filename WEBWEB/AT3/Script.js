function gerarTabuada() {
    const num = parseInt(document.getElementById("num").value);
    const resultMult = document.getElementById("resultado");
    console.log(typeof num)



    

  let conteudo = "";
for (let i = 1; i <= 10; i++) {
    conteudo += `${num} x ${i} = ${num * i}<br>`;
    console.log(typeof conteudo)
}
resultMult.innerHTML = conteudo;

}