/* ALGORITMO:
1. Criar um arquivo HTML com a estrutura pedida;
2. Criar o jogo com as seguintes condições:
    A. Desenvolver a função de escolha aleatória da máquina.
    B. Criar entrada relacionada ao input para o jogador
    C. Criar o número tentativas e manipular o número delas.
        I - Criar a função das tentativas
        II - Pegar as tentativas
        III - Manipular as tentativas, reduzindo seu número (não foi através das funções, mas pela est. de repetição)
    D. Desenvolver o laço de repetição para decrementar as tentativas.
    E. Habilitar a mensagem a ser exibida, de acordo com a vitória ou a derrota.
*/


/* FUNÇÃO QUE PEGA OS IDS DOS ELEMENTOS */

const obterelemento = (id) => document.getElementById(id)



/* FUNÇÃO DE ESCOLHA */
function Funcaoescolha () {
    /* FUNÇÃO DE ESCOLHA DA MÁQUINA */
    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Escolhamaquina = Math.floor(Math.random() * (max - min) + min);
    }
    console.log(getRandomInt(1, 100));
    
    /*VARIÁVEIS*/ 
    let escolha = document.getElementById("numero").value;  
    let t = 10
    /* IFS*/
    if (escolha == Escolhamaquina) {
        obterelemento("vitoria").textContent = "VOCÊ VENCEU!"
    }
    else if (escolha =! Escolhamaquina) {
        obterelemento("tentarmais").textContent = "O número escolhido não corresponde. Tente novamente."
        
    }
    else if (t == 0) {
        obterelemento("derrota").textContent = "Acabou suas tentativas. Você perdeu!"
    } 
    /* FOR */
    while (t <= 10) {
       obterelemento('continuar').textContent = 'Errou. Deseja continuar?'
        if (obterelemento('butao1') == true) {
           t = t - 1
        }
        
        else if (obterelemento('butao1') == true) {
            break
        }
        else {obterelemento("errado").textContent = "A resposta deve ser 'S' ou 'N' e não escrito por inteiro."}
        
    }
    obterelemento('tentativas').textContent = 'Tentativas restantes: ' + t
}

/* FUNÇÃO DAS TENTATIVAS */






/* CHAMAMENTO DAS FUNÇÕES */






/* NÃO CONSEGUI UTILIZAR ESTE CÓDIGO, CONFORME FOI PASSADO
    const maquina = (x, y) => Math.random(x, y);
    const Escolhamaquina = maquina(0, 100)
    console.log(Escolhamaquina) */

    


