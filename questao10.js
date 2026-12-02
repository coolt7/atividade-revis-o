let botao = document.getElementById("mostrar");
botao.addEventListener("click", function () {
    let nome = document.getElementById("nome").value;
    document.getElementById("saida").innerText = "Boa tarde, " + nome;
});
