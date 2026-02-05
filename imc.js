function calcularImc() {
    const peso = document.getElementById("pesoAtual").value;
    const altura = document.getElementById("altura").value;

    if (peso === "" || altura === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const imc = peso / (altura * altura);

    document.getElementById("imcCalculado").innerText =
        `Seu IMC é: ${imc.toFixed(2)}`;

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    document.getElementById("classificacaoImc").innerText =
        `Classificação: ${classificacao}`;
}
