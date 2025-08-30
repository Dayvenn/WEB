document.getElementById("drawTriangulo").addEventListener("click", function() {
    const input = document.getElementById("Tam").value;
    const Tam = Number(input);
    console.log(typeof drawTriangulo)



    for (let i = 1; i <= Tam; i++) {
        console.log("*".repeat(i));
        
    }
});