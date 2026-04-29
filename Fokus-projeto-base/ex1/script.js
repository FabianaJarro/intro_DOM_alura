const foco = document.querySelector('.botao--foco');
const curto = document.querySelector('.botao--curto');
const longo = document.querySelector('.botao--longo');
const botoes = document.querySelectorAll('.botao')

foco.addEventListener('click', () => {
    console.log("clicou")
})

curto.addEventListener('click', () => {

})

botoes.forEach(botao => {
    botao.addEventListener('click', () => {

    botoes.forEach(botao =>
        botao.classList.remove('active'));

    botao.classList.add('active');
    })

})

