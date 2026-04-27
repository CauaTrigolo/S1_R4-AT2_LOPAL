let valorcompra;
let cashback;
let desconto;
let total;

valorcompra = Number(prompt("Insira valor de compra: ")); // valor da compra

if (isNaN(valorcompra)) { // aceitar resposta so em numeros
    alert(`Por favor digite um valor valido`) // digitar  algarismos
} 
else {
    if (valorcompra >= 150) {  //operaçao verdadeira
        desconto = valorcompra * 0.02; // calculo do desconto
        total = valorcompra - desconto;// calculo do valor total

        alert("Desconto sera de: " + desconto.toFixed(2) + " reais" + ", e valor total compra ficara de: " + total.toFixed(2))
    }
    else {
    cashback = valorcompra * 0.02 // calculo do cashback
    alert("O valor de cashback sera de: " + cashback.toFixed(2) + " e valor da compra ficara: " + valorcompra.toFixed(2) + " reais!")

}
}

