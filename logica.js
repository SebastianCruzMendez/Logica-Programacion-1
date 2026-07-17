function solicitarNumero(mensaje) {
    let numero;
    while (true) {
        let entrada = prompt(mensaje);
        
        numero = Number(entrada);
        
        if (entrada !== null && entrada.trim() !== "" && !isNaN(numero)) {
            break;
        }
        
        alert("Entrada inválida. Por favor, ingresa un número.");
    }
    return numero;
}

let num1 = solicitarNumero("Ingresa el primer número:");
let num2 = solicitarNumero("Ingresa el segundo número:");
let num3 = solicitarNumero("Ingresa el tercer número:");

const resultadoDOM = document.getElementById("resultado");

if (num1 === num2 && num2 === num3) {
    let mensajeIguales = `Los tres números son iguales: ${num1}, ${num2}, ${num3}`;
    
    console.log(mensajeIguales);
    resultadoDOM.innerHTML = `<p><strong>${mensajeIguales}</strong></p>`;
    
} else {
    let numeros = [num1, num2, num3];

    let mayorAMenor = [...numeros].sort((a, b) => b - a);
    
    let menorAMayor = [...numeros].sort((a, b) => a - b);

    
    console.log("Ordenados de mayor a menor: " + mayorAMenor.join(", "));
    console.log("Ordenados de menor a mayor: " + menorAMayor.join(", "));

    resultadoDOM.innerHTML = `
        <p><strong>Números ingresados:</strong> ${numeros.join(", ")}</p>
        <p><strong>Ordenados de mayor a menor:</strong> ${mayorAMenor.join(", ")}.</p>
        <p><strong>Ordenados de menor a mayor:</strong> ${menorAMayor.join(", ")}.</p>
    `;
}