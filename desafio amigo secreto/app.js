amigos = [];
function adicionarAmigo(){
    let nomeDoAmigo = document.querySelector('input').value;
    if (nomeDoAmigo == ""){
        alert("Por favor, digite um nome para o sorteio!");
    } else{
        amigos.push(nomeDoAmigo);
        document.querySelector('input').value = "";
    }
    atualizarLista();
}
function atualizarLista() {
    let listaAmigos = document.getElementById('listaAmigos'); 
    listaAmigos.innerHTML = ""; 
    for (let i = 0; i < amigos.length; i++) {
        let novoAmigo = document.createElement('li');
        novoAmigo.textContent = amigos[i];
        listaAmigos.appendChild(novoAmigo);
    }
}
function sortearAmigo (){
    if (amigos.length != 0) {
        let amigoSorteado = Math.floor(Math.random() * amigos.length);
        let listaResultado = document.getElementById('resultado'); 
        listaResultado.innerHTML = ""; 
        let elementoSorteado = document.createElement('li');
        elementoSorteado.textContent = `Parabéns você foi sorteado ${amigos[amigoSorteado]}`;
        listaResultado.appendChild(elementoSorteado);
    }
}