//   Capturar o movimento do mouse na tela

// function handleMouseMove(event){

//     console.log(event);

// }
//   Função de seta com retorno na mesma linha
// const handleMouseMove = event => console.log(event);




//   Acessando as propriedades do expecíficas do Mousemove
// const handleMouseMove = (event) =>{

//     const clientX = event.clientX;
//     const clientY = event.clientY;
//     const target = event.target;

//     console.log(clientX, clientY, target);

// }


//   Desestruturando o objeto, acessando propriedades de forma mais simples e moderna

//   Forma moderna e mais verbosa
// const handleMouseMove = (event) =>{
//     const{clientX, clientY, target} = event;
//     console.log(clientX, clientY, target);
// }


//    Forma mais moderna e mais condensada

// const handleMouseMove = ({clientX, clientY, target}) =>{

//     console.log(clientX, clientY, target);

// }
























//   APLICANDO A DESESTRUTURAÇÃO EM ARRAYS
const escolas = ['ITA', 'IME', 'EsPCEx'];

const [melhor, bom, maisOuMenos] = escolas;
console.log(melhor, bom, maisOuMenos);
console.log(escolas);














//   HOOKS (react) é uma desestruturação: uma função que irá retornar um array com um valor e uma função

const useState = ['blue', function(color){

    useState[0] = color; //   Passando o valor do parâmetro

}];

//    ou seja = color = 'blue' / setColor = function(cor){...}
const [color, setColor] = useState;

// setColor vai alterar o valor de color (mudança de estado).
setColor('orange');
console.log(useState);
setColor('yellow');
console.log(useState);











//   Refere-se ao elemento raiz do documento, equivaletne ao HTML da página
// document.documentElement.addEventListener('mousemove', handleMouseMove);