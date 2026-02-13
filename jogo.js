/* ALGORITMO:
1. Criar um arquivo HTML com a estrutura pedida;
2. Criar o jogo com as seguintes condições:
    A. Desenvolver a função de escolha aleatória da máquina. (X)
    B. Criar entrada relacionada ao input para o jogador (X)
    C. Criar o número tentativas e manipular o número delas.
        I - Criar a função das tentativas (X)
        II - Pegar as tentativas (X)
        III -  Desenvolver o laço de repetição para decrementar as tentativas.

    D. Habilitar a mensagem a ser exibida, de acordo com a vitória ou a derrota. (X)
*/


/* FUNÇÕES */

const obterelemento = (id) => document.getElementById(id)
const subtracao = (a, b) => a - b;


/* FUNÇÃO DE ESCOLHA DA MÁQUINA */
    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return escolhamaquina = Math.floor(Math.random() * (max - min) + min);
        
    }
        console.log(getRandomInt(1, 100));

/*LAÇO FOR DENTRO DA FUNÇÃO TENTATIVAS*/ 
    function tentativas (inicial, final ,razao) {
        let subtrair = 10
        for (let t = inicial; t <= final; t++) {
            subtracao(subtrair, inicial)
            
        }
    }
 
function Funcaoescolha () {
    
    /* FUNÇÃO DE ESCOLHA */
    let escolha = document.getElementById("numero").value;
    
    /* CHAMADA DA OBTERELEMENTO E DA TENTATIVA*/
    obterelemento('tentativas').textContent = 'TENTATIVAS RESTANTES: ' + tentativas(1, 10, 1).value
     
    /*ESTRUTURAS CONDICIONAIS */
    if(escolha == escolhamaquina) {
        obterelemento('vitoria').textContent = 'Parabéns, você venceu!';
        obterelemento('estima').textContent = ' '
    }

    else if (escolha != escolhamaquina) {
        
        if (escolhamaquina <= 50) {
            obterelemento('estima').textContent = 'O Número não corresponde. Tente novamente! O número é igual ou menor que 50.'
        
        }
        else if (escolhamaquina => 50) {
            obterelemento('estima').textContent = 'O Número não corresponde. Tente novamente! O número é igual ou maior que 50.'
        }    
    }                     

    else if (subtrair == 0) {
        obterelemento('Suas tentativas acabaram. Você perdeu.')
    } 
    else {'Por favor, digite algum número válido.'}
    
}    
       
/* NÃO CONSEGUI UTILIZAR ESTE CÓDIGO, CONFORME FOI PASSADO
    const maquina = (x, y) => Math.random(x, y);
    const Escolhamaquina = maquina(0, 100)
    console.log(Escolhamaquina) */

    


