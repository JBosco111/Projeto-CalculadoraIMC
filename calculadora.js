function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

   if (isNaN(peso) || isNaN(altura) || altura <= 0) {
  alert("Preencha os campos corretamente");
  return;
    }

    let imc = peso / (altura * altura);

    let classificacao = "";

    if (imc < 18.5){
        classificacao = "Abaixo do peso ideal";
    } else if (imc < 25) {
        classificacao = "Parabéns! Você está com o IMC ideal para você!";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Cuidado! Você está dentro da classificação para obesidade, procure um médico para melhores instruções" 
    }

    document.getElementById("resultado").innerText = "Seu IMC atual é: " + imc.toFixed(2);

    document.getElementById("classificacao").innerText = classificacao;
}