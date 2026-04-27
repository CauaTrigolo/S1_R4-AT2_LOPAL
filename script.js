let altura = (Number(prompt("Me informe a sua altura: ")));
if (altura >= 1.50) {
    alert(`Voce tem altura suficiente, pode entrar no brinquedo`);
} else {
    if (altura < 1.50)
        alert(`Por favor retire-se, nao tem altura suficiente!`);
}