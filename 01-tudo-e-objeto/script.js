// Objeto com um método ativar() que irá alterar a classe
const menu = {

    class: '.principal',
    ativar(){

        const menuElement = document.querySelector(this.class);
        console.log(menuElement);

    }

}

const array = ['10', '20', '30'];

// Função declarada de maneira litera. Pode ser chamada antes de ser atribuído ao código
function somar(){

    const resultado = array[0] + array[1] + array[2];
    return resultado;

}


// Função declarada como uma expressão de função anônima atribuída a uma variável

const somar2 = function(){

    const numArray = array.map(Number);
    const resultado = numArray[0] + numArray[1] + numArray[2];
    return resultado;

}

//  Função declarada como uma função anônima atribuída a uma variável. Pode ser chamada após a 
const somar3 = () => {

    const numArray = array.map(Number);
    const resultado = numArray[0] + numArray[1] + numArray[2];
    return resultado;
    
}