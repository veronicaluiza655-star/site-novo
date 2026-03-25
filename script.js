// Data automática
const dataElemento = document.getElementById("data");
const hoje = new Date();

dataElemento.textContent = hoje.toLocaleDateString("pt-BR");

// Curtidas
let curtidas = 0;

function curtirNoticia() {
    curtidas++;
    document.getElementById("curtidas").textContent = curtidas;
}