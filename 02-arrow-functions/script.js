//   Função para mudar o nome para letras maiúsculas
function uppername1(name){

    return name.toUpperCase();

}

//   Colocando a função dentro de uma constante (expressão)
const uppername2 = function(name){

    return name.toUpperCase();

}

//   Declarando como uma função anônima
const uppername3 = (name) => {

    return name.toUpperCase();

}

//   Podemos omitir o parênteses quando tem apenas um parâmetro
const uppername4 = name => {
    return name.toUpperCase();
}

//   Quando tem apenas um parâmetro não precisa dos parênteses (podemos omitir o parênteses() e as chaves{})
const uppername5 = name => name.toUpperCase();

const countLetters = word => word.length;

// *********************************** MEUS TESTES ***********************************

// const menu = document.querySelector('.principal');

// menu.addEventListener('click', () =>{
//     menu.className = 'active';
// })



// const menu = {

//     class: '.principal',
//     ativar(){

//         const menuElement = document.querySelector(this.class);
//         menuElement.addEventListener('click', ()=>{
//             menuElement.className = 'active';
//         })

//     }

// }
// menu.ativar();


const menu = document.querySelector('.principal');
menu.addEventListener('click', ()=>{
    menu.classList.toggle('active');
    menu.classList.toggle('principal');
});

// *********************************** SOLUÇÂO DO PROFESSOR ***********************************

// ___________________________________ SOLUÇÂO PROFESSOR 1 ___________________________________
// class Menu{

//     // Receita para construir um novo objeto
//     constructor() {

//         this.menuElement = document.querySelector('.principal');
//         console.log(this);

//     }

//     // Método para mudar a cor de fundo da letra

//     addActiveEvent() {

//         this.menuElement.addEventListener('click', function (event){

//             event.target.classList.add('active');

//         });

//     }

// };
// const cardapio = new Menu();
// cardapio.addActiveEvent()