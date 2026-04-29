

const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco')
const curtoBt = document.querySelector('.app__card-button--curto')
const longoBt = document.querySelector('.app__card-button--longo')
const banner = document.querySelector('.app__image')
const titulo = document.querySelector('.app__title')
const botoes = document.querySelectorAll('.app__card-button')
const musicaFocoInput = document.getElementById('alternar-musica');
const musica = new Audio('./sons/luna-rise-part-one.mp3')

let tempoDecorridoEmSegundos= 5
//esa uttlima vais ser um objeto de js do tipo audio
//readfile
//No entanto, esse método deve ser usado apenas quando o arquivo for efetivamente utilizado durante a execução das nossas funções e métodos.

// Isso não é tão aconselhável porque pode atrasar o carregamento do projeto. Se um arquivo muito pesado for carregado durante a execução do projeto, isso pode prejudicar a experiência para o usuário.

// Por outro lado, se armazenarmos todos os arquivos em variáveis logo no início de código, nosso projeto já terá todos os arquivos quando for lido. Isso melhora significativamente a experiência da pessoa usuária e permite que tudo funcione de maneira mais rápida.

//(".") classes
//#pra  ID

// const timerBt=document.getElementById('start-pause')
focoBt.addEventListener('click', () => {
    alterarContexto('foco')
    focoBt.classList.add('active')
})

curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-curto')
    curtoBt.classList.add('active')
})

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo')
    longoBt.classList.add('active')
})

function alterarContexto(contexto) {  //Esse parâmetro representa cada item do array/lista
    botoes.forEach(function (contexto) {
        contexto.classList.remove('active') //usamos o método classList() para adicionar e remover classes. Ele não tem só essas duas funções, mas também o contains e o toggle. 
    })
    html.setAttribute('data-contexto', contexto) //“altere o atributo do elemento <html>”0
    banner.setAttribute('src', `/Fokus-projeto-base/imagens/${contexto}.png`)

    //emplate string (${}), porque estamos inserindo um valor JavaScript
    //dentro de um conjunto de elementos HTML.

    switch (contexto) {
        case "foco":
            titulo.innerHTML = ` Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case "descanso-curto":
            titulo.innerHTML = ` Que tal dar uma respirada,<br>
                <strong class="app__title-strong">Faça uma pausa curta.</strong>`
            break;
        case "descanso-longo":
            titulo.innerHTML = ` Hora de voltar à superficie,<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>`

        default:
            break;

    }
}


musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause()
    }
    musica.loop=true
})

const contagemRegressiva=()=>{
    tempoDecorridoEmSegundos-=1;
    console.log("ooooo")
}


//evento de alteração (change). Esse é o evento que normalmente usamos ao trabalhar com inputs do tipo checkbox, para alternar entre true e false
//função anonima

//caso vc não lembre fabi, função anonima são declaradas sem um identificador (nome), usadas
//frequententemente como valores, atribuidas a váriaveis ou passadas como callbacks. 
//basicamente ARROW FUNCTION ksksks (() => {})

//paused, propriedade do objeto áudio(como eu disse esse objeto é nativo do js), métodos, play e pause
//tbm dá pra as propriedades: volume e currentTime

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
//elemnto é o elemnto HTML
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


//____________________________-
//O método toggle() do classList permite alternar uma classe em um elemento Se a classe já estiver presente no elemento, o método a remove; caso contrário, ele a adiciona

//const element = document.getElementById('meuElemento');
//element.classList.toggle('minhaClasse');

//pra verificar se uma classe especifica está associada a um elemento, podemos usar o método contains() do classList

// const element = document.getElementById('meuElemento');
// if (element.classList.contains('minhaClasse')) {
//   // A classe 'minhaClasse' está presente no elemento
//   // Faça algo aqui...
// }


//dá pra substituir uma classe por outra usando métodos com add() e remove()

// const element = document.getElementById('meuElemento');
// element.classList.remove('classeAntiga');
// element.classList.add('classeNova');

//dá pra manipular várias classes de uma vez usando o método add ou remove passando vários argumentos separados por vírgula. 

//const element = document.getElementById('meuElemento');
// element.classList.add('classe1', 'classe2', 'classe3');
// element.classList.remove('classe2', 'classe3');




