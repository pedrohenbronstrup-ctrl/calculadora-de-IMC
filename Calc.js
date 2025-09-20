function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        document.getElementById("resultado").textContent = "Por favor, insira valores válidos.";
        document.getElementById("classificacao").textContent = "";
        return;
    }

    let imc = peso / (altura * altura);
    document.getElementById("resultado").textContent = "Seu IMC é: " + imc.toFixed(2);

    let classificacao = "";
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc < 39.9) {
        classificacao = "Obesidade";
    } else {
        classificacao = "Obesidade grave";
    }

    document.getElementById("classificacao").textContent = "Classificação: " + classificacao;
}