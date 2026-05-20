let tag;
let texto;
let numeroAleatorio;
let titulo;
let chute;
let tentativas=1;
let mensagemTentativa;
let contadorDeJogadas=0;
let numeroDaRodada;
let numeroSecreto=[];


function reiniciarJogo(){
    numeroAleatorio= gerarNumeroAleatorio();
    limparCampo();
    tentativas=1;
    exibirTextoTela('h1', 'Jogo do número secreto');
    exibirTextoTela('p', 'Escolha um número entre 1 e 100');
    
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
reiniciarJogo();

function exibirTextoTela(tag, texto){
    titulo = document.querySelector(tag);
    titulo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function gerarNumeroAleatorio(){
    numeroDaRodada= parseInt(Math.random()*10+1);
    if(numeroSecreto.includes(numeroDaRodada)){
        gerarNumeroAleatorio();

    }else{
        numeroSecreto.push(numeroDaRodada);
        alert(numeroSecreto[contadorDeJogadas]);
        contadorDeJogadas++;
        return numeroDaRodada;

    }
    

}


function limparCampo(){
    chute = document.querySelector('input');
    chute.value='';
}

function verificarChute(){
   
    chute = document.querySelector('input').value;
    if(chute == numeroAleatorio){
        exibirTextoTela('h1','você acertou');
        mensagemTentativa= tentativas>1?`Você descobriu o número secreto em ${tentativas} tentativas`:`Você descobriu o número secreto em ${tentativas} tentativa`;
        exibirTextoTela('p',mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
        
    }else{
        if(chute<numeroAleatorio){
            exibirTextoTela('p','você errou o numero é maior');

        }else{
            exibirTextoTela('p','você errou o numero é menor');
        }
        limparCampo();
        tentativas++;
        exibirTextoTela('h1', 'Tente novamente');

    }
    
}



