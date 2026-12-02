
const boneco = document.querySelector('#boneco');
const obstaculo = document.querySelector('#obstaculo');
const cenario = document.querySelector('#centro_de_tudo');
const gameover = document.querySelector('#gameover');
const reiniciar = document.querySelector('#reiniciar');

let posicao = 0;
let jogoAtivo = true;

document.addEventListener('keydown', controlar);
boneco.addEventListener('animationend', parar);

function controlar(evento) {

    if (!jogoAtivo) return;

    if (evento.key === 'ArrowUp') {
        if (!boneco.classList.contains('pulando')) {
            boneco.classList.add('pulando');
        }
    }

    if (evento.key === 'ArrowLeft') {
        posicao -= 10;
    }

    if (evento.key === 'ArrowRight') {
        posicao += 10;
    }

    const limite = cenario.clientWidth - boneco.offsetWidth;

    if (posicao < 0) {
        posicao = 0;
    }

    if (posicao > limite) {
        posicao = limite;
    }

    boneco.style.left = posicao + 'px';
}

function parar() {
    boneco.classList.remove('pulando');
}

function detectarColisao() {
    if (!jogoAtivo) return;

    // Pega a hitbox da imagem do Sonic, não da div alta de 210px
    const sonicImg = boneco.querySelector('img');
    const bonecoRect = sonicImg.getBoundingClientRect();
    const obstaculoRect = obstaculo.getBoundingClientRect();

    if (
        bonecoRect.right > obstaculoRect.left &&
        bonecoRect.left < obstaculoRect.right &&
        bonecoRect.bottom > obstaculoRect.top &&
        bonecoRect.top < obstaculoRect.bottom
    ) {
        fimDeJogo();
    }
}


function fimDeJogo() {

    jogoAtivo = false;

    obstaculo.classList.add('parar');

    boneco.style.animation = 'none';

    gameover.style.display = 'flex';


    document.removeEventListener('keydown', controlar);
}

function reiniciarJogo() {

    // Ativa o jogo novamente
    jogoAtivo = true;

    // Volta o boneco para a posição inicial
    posicao = 0;
    boneco.style.left = '0px';

    // Remove a animação de pulo
    boneco.classList.remove('pulando');
    boneco.style.animation = '';

    // Reinicia o obstáculo
    obstaculo.classList.remove('parar');

    obstaculo.style.animation = 'none';
    obstaculo.offsetHeight;
    obstaculo.style.animation = '';

    // Esconde as mensagens
    gameover.style.display = 'none';

    // Libera os comandos novamente
    document.addEventListener('keydown', controlar);
}

// Evento do botão
reiniciar.addEventListener('click', reiniciarJogo);

// Verifica colisões
setInterval(detectarColisao, 10);