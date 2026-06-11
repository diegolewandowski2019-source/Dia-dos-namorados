// ============================================
// DADOS DAS PERGUNTAS - PERSONALIZE AQUI!
// ============================================
// ============================================
// CONTADOR DE DIAS JUNTOS
// ============================================

function calcularDiasJuntos() {
    const dataInicio = new Date(2023, 0, 1); // 01/01/2023 (janeiro é mês 0)
    const dataHoje = new Date();
    
    // Remove as horas para contar dias exatos
    dataInicio.setHours(0, 0, 0, 0);
    dataHoje.setHours(0, 0, 0, 0);
    
    const diferencaMs = dataHoje - dataInicio;
    const diasJuntos = Math.floor(diferencaMs / (1000 * 60 * 60 * 24));
    
    return diasJuntos;
}

function atualizarContador() {
    const contadorElement = document.getElementById('contadorDias');
    if (contadorElement) {
        const dias = calcularDiasJuntos();
        contadorElement.innerHTML = `💕 Juntos a <strong>${dias}</strong> dias 💕`;
    }
}
const perguntas = [
    {
        texto: "Qual a nossa comida favorita juntos?",
        alternativas: ["Pizza", "Hambúrguer", "Sushi", "Lasanha"],
        correta: "Hambúrguer",
        textoFofo: "🥰 Cada hambúrguer que dividimos virou uma memória deliciosa! Do seu jeitinho, do meu, e a gente se completa até na hora de morder. Obrigado por cada mordida compartilhada, meu amor! 💕",
        foto: "fotos/foto1.jpg"
    },
    {
        texto: "Onde rolou nosso primeiro beijo?",
        alternativas: ["No carro", "Na laje", "Na praia", "No parque"],
        correta: "Na laje",  // ALTERE conforme sua realidade
        textoFofo: "🌊 Aquele dia lá em cima foi mágico! O vento, e seu olhar... Acho que até o céu parou pra ver a gente. Meu coração bate mais forte só de lembrar desse momento perfeito! 💋",
        foto: "fotos/foto2.jpg"
    },
    {
        texto: "Qual a data da nossa primeira mensagem no whatsapp?",
        alternativas: ["17/08", "15/08", "12/08", "20/08"],
        correta: "17/08",  // ALTERE
        textoFofo: "📺 Horas e horas ao seu lado, rindo, e te olhando, pedindo mais tempo com você, qualquer maratona vira a melhor aventura do mundo. Você é minha série favorita! ❤️",
        foto: "fotos/foto3.jpg"
    },
    {
        texto: "Qual apelido carinhoso eu mais te chamo?",
        alternativas: ["Amor", "Vida", "gatinha", "Meu tudo"],
        correta: "Amor",  // ALTERE
        textoFofo: "💘 'Amor' é só o começo do que você significa pra mim. Você é minha calma, minha festa, minha casa. Te escolher foi a melhor decisão da minha vida, Iandra! ✨",
        foto: "fotos/foto4.jpg"
    },
    {
        texto: "Quem falou EU TE AMO PRIMEIRO?",
        alternativas: ["Diego", "Iandra", "Os dois juntos", "Não falamos"],
        correta: "Diego",  // ALTERE
        textoFofo: "🌸 Aquele dia ficou guardado no meu coração. Prometo que vamos criar muitos momentos especiais assim. Amo você! 💑",
        foto: "fotos/foto5.jpg"
    },
    {
        texto: "O que eu mais gosto de fazer com você?",
        alternativas: ["Te abraçar", "Te beijar", "Conversar", "Tudo HEHE"],
        correta: "Tudo HEHE",  // ALTERE
        textoFofo: "🤗 Seu abraço é meu porto seguro, seu beijo o lugar favorito no mundo inteiro! Ali eu me sinto seguro, amado e completo. Não troco um abraço seu por nada nessa vida. Te amo infinito! 🌟",
        foto: "fotos/foto6.jpg"
    }
];

// PERGUNTA FINAL ESPECIAL
const perguntaFinal = {
    texto: "Quem é o meu amor eterno?",
    alternativas: ["Eu", "Eu", "Eu", "Eu", "Eu"], // todas iguais
    correta: "Eu",
    textoFofo: "💖💖💖 VOCÊ ACERTOU, MEU AMOR! 💖💖💖<br><br>✨ Essa era a única pergunta que realmente importava. ✨<br><br>Porque você, Iandra, É o meu amor eterno. Minha escolha, minha certeza, minha razão de sorrir todos os dias.<br><br>Obrigado por existir e transformar minha vida em algo lindo. Te amo pra sempre e além! 💍👰💒<br><br><strong>❤️ Feliz Dia dos Namorados, minha vida! ❤️</strong>",
    foto: "fotos/fotoFinal.jpg"
};

// ============================================
// LÓGICA DO QUIZ (NÃO MEXER AQUI EM BAIXO)
// ============================================

let etapaAtual = 0;
let aguardandoProximo = false;
let perguntaFinalRespondida = false;
let emPerguntaFinal = false;

// Elementos DOM
const telaCapaDiv = document.getElementById('telaCapa');
const telaQuizDiv = document.getElementById('telaQuiz');
const btnComecar = document.getElementById('btnComecar');
const perguntaTexto = document.getElementById('perguntaTexto');
const alternativasDiv = document.getElementById('alternativasDiv');
const respostaArea = document.getElementById('respostaArea');
const textoFofo = document.getElementById('textoFofo');
const fotoAtual = document.getElementById('fotoAtual');
const btnProximo = document.getElementById('btnProximo');
const progresso = document.getElementById('progresso');
const audioPlayer = document.getElementById('audioPlayer');
const btnMusic = document.getElementById('btnMusic');

// Controle da música (autoplay precisa de interação do usuário)
let musicaTocando = false;

btnMusic.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        btnMusic.textContent = '🔊';
    } else {
        audioPlayer.pause();
        btnMusic.textContent = '🔇';
    }
});

// Tentar dar play automaticamente (alguns navegadores bloqueiam)
document.body.addEventListener('click', function iniciarMusica() {
    if (!musicaTocando) {
        audioPlayer.play().catch(e => console.log('Autoplay bloqueado'));
        musicaTocando = true;
    }
}, { once: true });

function atualizarProgresso() {
    if (!emPerguntaFinal) {
        progresso.textContent = `📖 Página ${etapaAtual + 1} de ${perguntas.length} 💕`;
    } else if (!perguntaFinalRespondida) {
        progresso.textContent = `💎 Página Especial - A Mais Importante 💎`;
    } else {
        progresso.textContent = `✨ Livro Concluído com Amor ✨`;
    }
}

function carregarPergunta() {
    respostaArea.style.display = 'none';
    aguardandoProximo = false;
    atualizarProgresso();
    atualizarContador();
    
    if (!emPerguntaFinal) {
        if (etapaAtual < perguntas.length) {
            const p = perguntas[etapaAtual];
            perguntaTexto.innerText = p.texto;
            alternativasDiv.innerHTML = '';
            p.alternativas.forEach(alt => {
                const btnAlt = document.createElement('div');
                btnAlt.classList.add('alternativa');
                btnAlt.innerText = alt;
                btnAlt.addEventListener('click', () => verificarResposta(alt, p.correta, p.textoFofo, p.foto, false));
                alternativasDiv.appendChild(btnAlt);
            });
        } else {
            emPerguntaFinal = true;
            carregarPerguntaFinal();
        }
    } else {
        carregarPerguntaFinal();
    }
}

function carregarPerguntaFinal() {
    perguntaTexto.innerText = perguntaFinal.texto;
    alternativasDiv.innerHTML = '';
    perguntaFinal.alternativas.forEach(alt => {
        const btnAlt = document.createElement('div');
        btnAlt.classList.add('alternativa');
        btnAlt.innerText = alt;
        btnAlt.addEventListener('click', () => verificarResposta(alt, perguntaFinal.correta, perguntaFinal.textoFofo, perguntaFinal.foto, true));
        alternativasDiv.appendChild(btnAlt);
    });
    respostaArea.style.display = 'none';
    aguardandoProximo = false;
    atualizarProgresso();
}

function verificarResposta(selecionada, correta, textoFofoConteudo, fotoSrc, ehFinal) {
    if (aguardandoProximo) return;
    
    if (selecionada === correta) {
        textoFofo.innerHTML = textoFofoConteudo;
        fotoAtual.src = fotoSrc;
        respostaArea.style.display = 'block';
        aguardandoProximo = true;
        
        if (ehFinal) {
            perguntaFinalRespondida = true;
            btnProximo.innerText = "✨ Para sempre ✨";
            atualizarProgresso();
        }
    } else {
        alert("❄️ Não foi dessa vez, meu amor! Tente outra alternativa ❤️");
    }
}

function avancarEtapa() {
    if (!aguardandoProximo) {
        alert("💭 Responda a pergunta primeiro, meu amor 💌");
        return;
    }
    
    if (!emPerguntaFinal) {
        if (etapaAtual + 1 < perguntas.length) {
            etapaAtual++;
            carregarPergunta();
        } else {
            etapaAtual++;
            emPerguntaFinal = true;
            carregarPerguntaFinal();
        }
    } else {
        if (perguntaFinalRespondida) {
            alert("✨💖 VOCÊ COMPLETOU O NOSSO LIVRO DO AMOR! 💖✨\n\nTe amo mais que tudo nessa vida, Iandra! ❤️");
            btnProximo.disabled = true;
            btnProximo.innerText = "❤️ Eternamente sua ❤️";
        } else {
            alert("💎 Ainda falta responder à pergunta mais especial, meu amor! 💎");
        }
    }
}

btnComecar.addEventListener('click', () => {
    telaCapaDiv.style.display = 'none';
    telaQuizDiv.style.display = 'block';
    etapaAtual = 0;
    emPerguntaFinal = false;
    perguntaFinalRespondida = false;
    aguardandoProximo = false;
    btnProximo.disabled = false;
    btnProximo.innerText = "Próximo 💕";
    carregarPergunta();
    Atualizarcontador();

});

btnProximo.addEventListener('click', avancarEtapa);