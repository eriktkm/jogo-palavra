// lista de palavras
let palavras = ["Roger", "amarelo", "7", "binha", "amo"]

// lista de dicas
let dicas = [
"Nome do professor",
"Malame",
"6",
"Juju",
"Te"
]

// mostrar dicas usando FOR
let lista = document.getElementById("listaDicas")

for(let i = 0; i < dicas.length; i++){

let item = document.createElement("li")
item.innerHTML = "Dica " + (i+1) + ": " + dicas[i]

lista.appendChild(item)
}

// função do jogo
function iniciarJogo(){

let pontos = 0
let i = 0

// percorre as palavras
while(i < palavras.length){

let tentativas = 3
let acertou = false

// enquanto ainda tiver tentativas
while(tentativas > 0 && acertou == false){

let chute = prompt("Dica: " + dicas[i] + "\nTentativas restantes: " + tentativas)

if(chute.toLowerCase() == palavras[i]){

alert("Acertou!")
pontos++
acertou = true
}else{
tentativas--

if(tentativas > 0){
alert("Errado! Tente novamente.")
}
}
}

// se não acertou após 3 tentativas
if(acertou == false){
alert("A resposta correta era: " + palavras[i])
}
i++
}
alert("Fim do jogo! Você fez " + pontos + " pontos!")

}