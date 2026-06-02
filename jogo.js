const botao = document.getElementById("botao")
const jogo = document.getElementById("jogo")
const pontuacao = document.getElementById("pontos")
const tempoTexto = document.getElementById("tempo")

const mensagem = document.getElementById("mensagem")
const msg = document.getElementById("msg")
const restartBtn = document.getElementById("restart")

let pts = 0
let tempo = 30
let meta = 40
let cronometro

let segundaChanceUsada = false
let podeTrocarFrase = true

let frases = [
    "Só isso que você tem?",
    "Eu esperava mais.",
    "Tá ficando complicado, né?",
    "Nem chegou perto.",
    "Você está me divertindo.",
    "Ainda não foi dessa vez.",
    "Eu nem precisei correr.",
    "Isso foi constrangedor.",
    "Tá perdendo pra mim.",
    "Você realmente tentou?",
    "Mais rápido que isso.",
    "Eu vi essa tentativa.",
    "Quase me acertou.",
    "Eu faria melhor.",
    "Tá difícil de assistir.",
    "Achei que conseguiria mais.",
    "Continue tentando.",
    "Você está facilitando.",
    "Nem estou me esforçando.",
    "Tá ficando pessoal.",
    "Eu já esperava isso.",
    "Não foi nem perto.",
    "Você pode fazer melhor?",
    "Eu continuo ganhando.",
    "Isso está engraçado.",
    "Mais uma tentativa falha.",
    "Eu fugiria também.",
    "Você não aprende.",
    "Tá cansando já?",
    "Ainda acredita na vitória?"
]

tempoTexto.innerText = `Tempo: ${tempo}`

function mostrarMensagem(texto) {
    msg.innerText = texto
    mensagem.style.display = "flex"
}

function fraseAleatoria() {

    let indice = Math.floor(Math.random() * frases.length)

    botao.innerText = frases[indice]
}

function moverBotao() {

    let largura = jogo.clientWidth
    let altura = jogo.clientHeight

    let larguraBotao = botao.clientWidth
    let alturaBotao = botao.clientHeight

    let x = Math.random() * (largura - larguraBotao)
    let y = Math.random() * (altura - alturaBotao)

    botao.style.transform = `translate(${x}px, ${y}px)`

    if (Math.random() < 0.3 && podeTrocarFrase) {

        fraseAleatoria()

        podeTrocarFrase = false

        setTimeout(() => {
            podeTrocarFrase = true
        }, 3000)
    }
}

function iniciarTimer() {

    cronometro = setInterval(() => {

        if (tempo > 0) {

            tempo--
            tempoTexto.innerText = `Tempo: ${tempo}`
        }

        if (tempo === 5 && pts < meta && !segundaChanceUsada) {

            segundaChanceUsada = true

            tempo += 10
            tempoTexto.innerText = `Tempo: ${tempo}`

            mostrarMensagem("😒 Você vai precisar disso.")

            setTimeout(() => {
                mensagem.style.display = "none"
            }, 1500)
        }

        if (tempo === 0) {

            clearInterval(cronometro)

            botao.style.display = "none"
            restartBtn.style.display = "block"

            if (pts >= meta) {

                mostrarMensagem(`🎉 Você venceu com ${pts} pontos!`)

            } else {

                mostrarMensagem(`💀 Você perdeu! Fez apenas ${pts} pontos.`)

            }
        }

    }, 1000)
}

botao.addEventListener("mouseenter", moverBotao)

botao.addEventListener("mousedown", () => {

    let fakeClick = Math.random()

    if (fakeClick < 0.1) {

        mostrarMensagem("😈 Clique anulado!")

        moverBotao()

        setTimeout(() => {
            mensagem.style.display = "none"
        }, 1000)

        return
    }

    pts++

    pontuacao.innerText = pts

    let evento = Math.random()

    if (evento < 0.03) {

        pts += 5

        pontuacao.innerText = pts

        mostrarMensagem("⭐ JACKPOT! +5 pontos!")

        setTimeout(() => {
            mensagem.style.display = "none"
        }, 1500)
    }

    if (pts % 10 === 0) {

        let sorte = Math.random()

        if(sorte < 0.7){

            let bonus = Math.floor(Math.random() * 5 ) + 1

            tempo += bonus
            tempoTexto.innerText = `Tempo: ${tempo}`

            mostrarMensagem(`⏳ +${bonus} segundos!`)
            
        }else{

            let penalidade = Math.floor(Math.random() * 3) + 1

            tempo -= penalidade
            tempo = Math.max(0, tempo)
            tempoTexto.innerText = `Tempo: ${tempo}`

            mostrarMensagem (`😈 -${penalidade} segundos!`)
        }

       
        setTimeout(() => {
            mensagem.style.display = "none"
        }, 1000)
    }

    moverBotao()
})

restartBtn.addEventListener("click", () => {

    clearInterval(cronometro)

    pts = 0
    tempo = 30
    segundaChanceUsada = false

    pontuacao.innerText = pts
    tempoTexto.innerText = `Tempo: ${tempo}`

    botao.innerText = "Me clique"

    botao.style.display = "block"
    botao.style.transform = "translate(0px, 0px)"

    mensagem.style.display = "none"
    restartBtn.style.display = "none"

    iniciarTimer()
})

iniciarTimer()