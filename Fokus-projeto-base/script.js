

const html = document.querySelector('html');
const focoBt=document.querySelector('.app__card-button--foco')
const curtoBt=document.querySelector('.app__card-button--curto')
const longoBt=document.querySelector('.app__card-button--longo')
const banner= document.querySelector('.app__image')
const titulo=document.querySelector('.app__title')

// const timerBt=document.getElementById('start-pause')

focoBt.addEventListener('click', ()=> {
    alterarContexto('foco')
})

curtoBt.addEventListener('click', ()=>{
    alterarContexto('descanso-curto')
})

longoBt.addEventListener('click', ()=>{
    alterarContexto('descanso-longo')
})

function alterarContexto(contexto){
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `/Fokus-projeto-base/imagens/${contexto}.png`)

    //emplate string (${}), porque estamos inserindo um valor JavaScript
    //dentro de um conjunto de elementos HTML.

    switch(contexto){
        case "foco":
            titulo.innerHTML= ` Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case "descanso-curto":
            titulo.innerHTML= ` Que tal dar uma respirada,<br>
                <strong class="app__title-strong">Faça uma pausa curta.</strong>`
            break;
        case "descanso-longo":
            titulo.innerHTML=` Hora de voltar à superficie,<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>`
                
        default:
            break;

    }
}



//Para passar o valor do parâmetro para uma função, basta incluir contexto como
// parâmetro de alterarContexto() na linha de código 19. Dessa forma, será
// percorrida toda a função e substituído tanto o valor do atributo como 
// também o caminho da imagem.

//inner HTML, pra trabalhar com strings

//no inner tbm dá pra fazer listas com '+'
//+= ele fica colocando mais um texto desses cada vez que vc clica no foco por exemplo, então seria super legal usar em listas



//AddEventListener, método disponivel para todos os elemntos HTML e permite que registramos
//funções (callbacks) qie serão chamadas quando um evento espicifico ocorre vão ser chamadas quando um evento especifico acontecer
//ai fica elemento.addEventListener(evento, callback)
//evento: É uma string que representa o tipo de evento que desejamos capturar.
//callback é a função que será chamada quando o evento ocorrer
//elemntoé o elemnto HTML
//evento de clique

//ai temos tipos de eventos:
//eventos de clique
//eventos de submissão de formulario(submit)
//eventos de teclado
//eventos de foco




//pra mudar ou adicionar um (novo) atributo da variavel HTML, usamos o método setAttribute, que precisa de dois argumentos (nomeAtributo, valorAtributo)
// recebe dois parametros (data contexto (oque vai mudar) e o foco (levar para o foco (queremos isso))

// curtoBt.addEventListener('click', ()=>{
//     html.setAttribute("data-contexto", 'descanso-curto');
//     banner.setAttribute("src", "/Fokus-projeto-base/imagens/descanso-curto.png")
// })

// longoBt.addEventListener('click', ()=>{
//     html.setAttribute("data-contexto", 'descanso-longo')
//     banner.setAttribute("src", "/Fokus-projeto-base/imagens/descanso-longo.png")
// })

//ex
//document.querySelector('html')
//document.querySelector('#timer')
//document.getElementsByClassName('app__image')
//document.getElementsByClassName('app__title')


// const timer= document.querySelector('#timer')

// const titulo= document.querySelector('.app__title')


//const duracaoFoco= 1500
//const descansoCurto= 300
//const descansoLongo= 900


/////////////////////////////////////////////
//Você está trabalhando em um projeto web e precisa inserir um novo elemento de parágrafo em uma seção específica do 
// seu documento HTML utilizando JavaScript. Você decidiu que a melhor maneira de fazer isso é através do método innerHTML.

//Qual a maneira correta de usar innerHTML para inserir um novo elemento de parágrafo com texto "Olá, mundo!" na seção com id "minhaSecao"?

//document.getElementById("minhaSecao").innerHTML = "<p>Olá, mundo!</p>"


