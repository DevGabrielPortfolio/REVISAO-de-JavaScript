// -------------------------------------------------------
// Função que simula useState com array [valor, setValor]
// -------------------------------------------------------

function useState(initialValue){

    const state = [initialValue];

    // Função para atualizar o valor dinamicamente
    const setValue = function(newValue) {

        state[0] = newValue;

    };

    // Retorno da função
    return [state, setValue];

}

// podemos mudar os estados com qualquer nome
const [contador, setContador] = useState(0);
setContador(contador[0] + 10);
console.log(contador[0]);


const [carne, setCarne] = useState('picanha');
setCarne('alcatra');
console.log(carne[0]);

const [cor, setCor] = useState('green');
setCor('blue');
console.log(cor[0]);

const [nome, mudarNome] = useState('SESI');
mudarNome('SENAI');
console.log(nome[0]);

const [isTrue, setTrue] = useState(false);
console.log(isTrue[0]);
setTrue(true);
console.log(isTrue[0]);